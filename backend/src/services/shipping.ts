import { env } from "../config/env";

/**
 * Delivery is handled entirely by GIG Logistics (GIGL):
 *  - Ibadan: same day
 *  - Everywhere else: 1-3 working days
 * The ETA rules below come from GIGL. The fee comes from GIGL's API when it is configured and reachable,
 * otherwise from the backup rates in .env (flagged as source "FALLBACK" on the order).
 */

export interface ShippingAddress {
  line1?: string;
  line2?: string;
  state: string;
  city: string;
}

export interface ShippingItem {
  name: string;
  quantity: number;
  weightGrams: number;
}

export interface ShippingQuote {
  fee: number;
  sameDay: boolean;
  etaText: string;
  estimatedDelivery: Date;
  source: "GIGL" | "FALLBACK";
}

/* ------------------------------ ETA rules ------------------------------ */

// Well-known Ibadan areas, so "Bodija" or "Ring Road" (without the word Ibadan) still counts as Ibadan.
const IBADAN_AREAS =
  /\b(ibadan|bodija|dugbe|mokola|agodi|challenge|ring ?road|iyaganku|jericho|akobo|apata|oluyole|samonda|sango|eleyele|molete|oje|ojoo|agbowo|gbagi|iwo ?road|old ?ife ?road|ui|ojurin|felele|orita|adeoyo|mapo|oke ?ado|new ?garage|iyana ?church|moniya|akinyele|egbeda|odo ?ona|apete|olodo|elewure|idi ?ishin|idiishin|oluyole|ologuneru|eleyele|alakia|agugu|total ?garden|bashorun|oranyan|ayeye|beere|ode ?aje)\b/i;

export function isIbadan(a: ShippingAddress): boolean {
  if (!/^oyo\b/i.test(a.state.trim())) return false;
  return IBADAN_AREAS.test(`${a.city} ${a.line1 ?? ""} ${a.line2 ?? ""}`);
}

export function addWorkingDays(from: Date, days: number): Date {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) left -= 1;
  }
  return d;
}

export function deliveryEta(a: ShippingAddress, now = new Date()) {
  if (isIbadan(a)) return { sameDay: true, etaText: "Same day (Ibadan)", estimatedDelivery: now };
  return { sameDay: false, etaText: "1-3 working days", estimatedDelivery: addWorkingDays(now, 3) };
}

/* ------------------------------ GIGL client ------------------------------ */
/*
 * NOTE: GIGL does not publish its API documentation; it is shared when GIGL approves your API account
 * (https://giglogistics.com/developer/). The endpoint paths and payloads below follow GIGL's third-party API as
 * we know it. Check them against the docs GIGL sends you; everything GIGL-specific lives in this section only.
 * If any call fails, the site keeps working: quotes use the backup rates and the order is flagged in the admin
 * panel so the shipment can be created by hand or retried.
 */

export const giglConfigured = () => !!(env.GIGL_EMAIL && env.GIGL_PASSWORD);

let cachedToken: { value: string; expires: number } | null = null;

async function giglFetch<T>(path: string, body?: unknown, retry = true): Promise<T> {
  if (!cachedToken || cachedToken.expires < Date.now()) {
    const res = await fetch(`${env.GIGL_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: env.GIGL_EMAIL, password: env.GIGL_PASSWORD }),
      signal: AbortSignal.timeout(15000),
    });
    const json = (await res.json().catch(() => null)) as { data?: { token?: string } } | null;
    const token = json?.data?.token;
    if (!res.ok || !token) throw new Error(`GIGL login failed (${res.status})`);
    cachedToken = { value: token, expires: Date.now() + 50 * 60 * 1000 };
  }
  const res = await fetch(`${env.GIGL_BASE_URL}${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${cachedToken.value}` },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20000),
  });
  if (res.status === 401 && retry) {
    cachedToken = null;
    return giglFetch<T>(path, body, false);
  }
  const json = (await res.json().catch(() => null)) as T | null;
  if (!res.ok || !json) throw new Error(`GIGL ${path} failed (${res.status}): ${JSON.stringify(json)?.slice(0, 300)}`);
  return json;
}

const totalKg = (items: ShippingItem[]) =>
  Math.max(0.1, items.reduce((sum, i) => sum + (i.weightGrams * i.quantity) / 1000, 0));

async function giglPrice(a: ShippingAddress, items: ShippingItem[]): Promise<number> {
  const json = await giglFetch<{ data?: { deliveryPrice?: number; grandTotal?: number; price?: number } }>("/price", {
    ReceiverAddress: [a.line1, a.line2, a.city, a.state].filter(Boolean).join(", "),
    ReceiverState: a.state,
    ReceiverCity: a.city,
    SenderState: env.PICKUP_STATE,
    SenderCity: env.PICKUP_CITY,
    PreShipmentItems: items.map((i) => ({ ItemName: i.name, Quantity: i.quantity, Weight: (i.weightGrams * i.quantity) / 1000 })),
    Weight: totalKg(items),
  });
  const fee = json.data?.grandTotal ?? json.data?.deliveryPrice ?? json.data?.price;
  if (typeof fee !== "number" || !Number.isFinite(fee) || fee < 0) throw new Error("GIGL returned no price");
  return Math.ceil(fee);
}

export interface ShipmentInput {
  orderNumber: string;
  receiver: { name: string; phone: string; email: string };
  address: ShippingAddress;
  items: ShippingItem[];
}

/** Books the pickup with GIGL. Returns the waybill / tracking number. */
export async function createGiglShipment(input: ShipmentInput): Promise<string> {
  if (!giglConfigured()) throw new Error("GIG Logistics is not configured (set GIGL_EMAIL and GIGL_PASSWORD)");
  const json = await giglFetch<{ data?: { waybill?: string; Waybill?: string } }>("/captureshipment", {
    ReceiverName: input.receiver.name,
    ReceiverPhoneNumber: input.receiver.phone,
    ReceiverEmail: input.receiver.email,
    ReceiverAddress: [input.address.line1, input.address.line2, input.address.city].filter(Boolean).join(", "),
    ReceiverState: input.address.state,
    ReceiverCity: input.address.city,
    SenderName: env.PICKUP_NAME,
    SenderPhoneNumber: env.PICKUP_PHONE,
    SenderAddress: env.PICKUP_ADDRESS,
    SenderState: env.PICKUP_STATE,
    CustomerReference: input.orderNumber,
    PreShipmentItems: input.items.map((i) => ({
      ItemName: i.name,
      Quantity: i.quantity,
      Weight: (i.weightGrams * i.quantity) / 1000,
    })),
  });
  const waybill = json.data?.waybill ?? json.data?.Waybill;
  if (!waybill) throw new Error("GIGL did not return a waybill number");
  return waybill;
}

/* ------------------------------ public API ------------------------------ */

export async function quoteShipping(a: ShippingAddress, items: ShippingItem[]): Promise<ShippingQuote> {
  const eta = deliveryEta(a);
  let fee: number;
  let source: ShippingQuote["source"] = "GIGL";
  try {
    if (!giglConfigured()) throw new Error("not configured");
    fee = await giglPrice(a, items);
  } catch (err) {
    if (giglConfigured()) console.error("GIGL price failed, using backup rate:", (err as Error).message);
    fee = eta.sameDay ? env.FALLBACK_SHIPPING_IBADAN : env.FALLBACK_SHIPPING_INTERSTATE;
    source = "FALLBACK";
  }
  return { fee, source, ...eta };
}
