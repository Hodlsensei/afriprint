import { Router } from "express";
import { OrderStatus, PartnerStatus } from "@prisma/client";
import { z } from "zod";
import { ah, HttpError, parsePage } from "../lib/http";
import { prisma } from "../lib/prisma";
import { randomToken, sha256 } from "../lib/security";
import { requirePartner } from "../middleware/auth";
import { orderInclude, serializePartnerOrder } from "../services/orders";
import { isSafeWebhookUrl } from "../services/webhooks";

/** Logged-in partner dashboard API (/api/partner/*). */
export const partnerRouter = Router();
partnerRouter.use(requirePartner);

const partnerDto = (p: NonNullable<Express.Request["partner"]>) => ({
  id: p.id,
  businessName: p.businessName,
  website: p.website,
  platform: p.platform,
  monthlyVolume: p.monthlyVolume,
  description: p.description,
  status: p.status,
  tier: p.tier,
  webhookUrl: p.webhookUrl,
  createdAt: p.createdAt,
});

partnerRouter.get("/me", (req, res) => {
  res.json({ partner: partnerDto(req.partner!) });
});

/** The /business application form. */
partnerRouter.put(
  "/application",
  ah(async (req, res) => {
    const body = z
      .object({
        businessName: z.string().trim().min(2).max(150),
        website: z.string().trim().max(300).optional(),
        platform: z.string().trim().max(80).optional(),
        volume: z.string().trim().max(80).optional(),
        description: z.string().trim().max(2000).optional(),
      })
      .parse(req.body);
    const partner = await prisma.partner.update({
      where: { id: req.partner!.id },
      data: {
        businessName: body.businessName,
        website: body.website,
        platform: body.platform,
        monthlyVolume: body.volume,
        description: body.description,
      },
    });
    res.json({ partner: partnerDto(partner) });
  }),
);

/** Day buckets are computed in Nigerian time (UTC+1, no DST) so "Mon..Sun" matches what the partner sees. */
const TZ = "Africa/Lagos";
const dayKey = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d); // YYYY-MM-DD
const dayName = (d: Date) => new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short" }).format(d);

/** Overview tab: totals + orders per day for the last 7 days (matches the dashboard chart). */
partnerRouter.get(
  "/stats",
  ah(async (req, res) => {
    const partnerId = req.partner!.id;
    const now = Date.now();
    const DAY = 24 * 60 * 60 * 1000;

    const [byStatus, recent, spend] = await Promise.all([
      prisma.order.groupBy({ by: ["status"], where: { partnerId }, _count: { _all: true } }),
      prisma.order.findMany({ where: { partnerId, createdAt: { gte: new Date(now - 8 * DAY) } }, select: { createdAt: true } }),
      prisma.order.aggregate({
        where: { partnerId, status: { not: OrderStatus.CANCELLED } },
        _sum: { total: true },
        _count: { _all: true },
      }),
    ]);

    const daily = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now - (6 - i) * DAY);
      return { date: dayKey(d), name: dayName(d), value: 0 };
    });
    for (const o of recent) {
      const slot = daily.find((d) => d.date === dayKey(o.createdAt));
      if (slot) slot.value += 1;
    }

    res.json({
      totalOrders: spend._count._all,
      totalSpend: spend._sum.total ?? 0,
      byStatus: Object.fromEntries(byStatus.map((s) => [s.status, s._count._all])),
      daily,
    });
  }),
);

partnerRouter.get(
  "/orders",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query);
    const where = { partnerId: req.partner!.id };
    const [total, rows] = await Promise.all([
      prisma.order.count({ where }),
      prisma.order.findMany({ where, include: orderInclude, orderBy: { createdAt: "desc" }, skip, take: limit }),
    ]);
    res.json({ data: rows.map(serializePartnerOrder), pagination: { page, limit, total } });
  }),
);

/* -------------------------------- API keys -------------------------------- */

partnerRouter.get(
  "/api-keys",
  ah(async (req, res) => {
    const keys = await prisma.apiKey.findMany({
      where: { partnerId: req.partner!.id, revokedAt: null },
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, prefix: true, lastUsedAt: true, createdAt: true },
    });
    res.json({ data: keys });
  }),
);

/** The full key is returned exactly once; only its SHA-256 is stored. */
partnerRouter.post(
  "/api-keys",
  ah(async (req, res) => {
    if (req.partner!.status !== PartnerStatus.APPROVED) {
      throw new HttpError(403, "Your partner account must be approved before you can create API keys");
    }
    const body = z.object({ name: z.string().trim().min(1).max(60).default("Default") }).parse(req.body ?? {});
    const active = await prisma.apiKey.count({ where: { partnerId: req.partner!.id, revokedAt: null } });
    if (active >= 10) throw new HttpError(409, "You can have at most 10 active API keys");

    const key = `pk_live_${randomToken(24)}`;
    const record = await prisma.apiKey.create({
      data: { partnerId: req.partner!.id, name: body.name, prefix: key.slice(0, 16), keyHash: sha256(key) },
      select: { id: true, name: true, prefix: true, createdAt: true },
    });
    res.status(201).json({ apiKey: { ...record, key } });
  }),
);

partnerRouter.delete(
  "/api-keys/:id",
  ah(async (req, res) => {
    const result = await prisma.apiKey.updateMany({
      where: { id: req.params.id, partnerId: req.partner!.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    if (result.count === 0) throw new HttpError(404, "API key not found");
    res.json({ ok: true });
  }),
);

/* -------------------------------- webhooks -------------------------------- */

partnerRouter.put(
  "/webhook",
  ah(async (req, res) => {
    const body = z.object({ url: z.string().trim().url().max(500).nullable() }).parse(req.body);
    if (body.url && !(await isSafeWebhookUrl(body.url))) {
      throw new HttpError(400, "Webhook URL must be a public https URL");
    }
    const partner = await prisma.partner.update({ where: { id: req.partner!.id }, data: { webhookUrl: body.url } });
    // The signing secret is shown so the partner can verify X-AfrPrint-Signature (HMAC-SHA256 of the raw body).
    res.json({ webhookUrl: partner.webhookUrl, signingSecret: partner.webhookSecret });
  }),
);
