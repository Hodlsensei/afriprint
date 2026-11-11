import dns from "node:dns/promises";
import net from "node:net";
import { env } from "../config/env";
import { hmac } from "../lib/security";
import { prisma } from "../lib/prisma";

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    );
  }
  const v = ip.toLowerCase();
  if (v.startsWith("::ffff:")) return isPrivateIp(v.slice(7));
  return v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80");
}

/** Partners supply webhook URLs, so refuse anything that points at our own network (SSRF guard). */
export async function isSafeWebhookUrl(raw: string): Promise<boolean> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (url.protocol !== "https:" && !(env.NODE_ENV !== "production" && url.protocol === "http:")) return false;
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return env.NODE_ENV !== "production";
  if (net.isIP(host)) return !isPrivateIp(host);
  try {
    const addrs = await dns.lookup(host, { all: true });
    return addrs.length > 0 && addrs.every((a) => !isPrivateIp(a.address));
  } catch {
    return false;
  }
}

/** Fire-and-forget signed POST to the partner's webhook URL. */
export async function notifyPartner(partnerId: string | null | undefined, event: string, data: unknown) {
  if (!partnerId) return;
  try {
    const partner = await prisma.partner.findUnique({ where: { id: partnerId } });
    if (!partner?.webhookUrl) return;
    if (!(await isSafeWebhookUrl(partner.webhookUrl))) {
      console.warn(`Skipping unsafe webhook URL for partner ${partner.id}`);
      return;
    }
    const body = JSON.stringify({ event, data, sent_at: new Date().toISOString() });
    await fetch(partner.webhookUrl, {
      method: "POST",
      redirect: "manual",
      signal: AbortSignal.timeout(5000),
      headers: {
        "Content-Type": "application/json",
        "X-AfrPrint-Event": event,
        "X-AfrPrint-Signature": `sha256=${hmac("sha256", partner.webhookSecret, body)}`,
      },
      body,
    });
  } catch (err) {
    console.warn("Partner webhook failed:", (err as Error).message);
  }
}
