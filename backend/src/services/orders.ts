import { DeliveryMethod, OrderStatus, PaymentProvider, PaymentStatus, Prisma, ProductStatus } from "@prisma/client";
import { z } from "zod";
import { env } from "../config/env";
import { HttpError } from "../lib/http";
import { prisma } from "../lib/prisma";
import { sendMail } from "./mail";
import { createGiglShipment, quoteShipping, type ShippingAddress } from "./shipping";
import { notifyPartner } from "./webhooks";

export const orderInclude = {
  items: true,
  events: { orderBy: { createdAt: "asc" } },
} satisfies Prisma.OrderInclude;

export type OrderFull = Prisma.OrderGetPayload<{ include: typeof orderInclude }>;

/* ----------------------------- input schemas ----------------------------- */

const httpUrl = z
  .string()
  .url()
  .max(500)
  .refine((u) => /^https?:\/\//i.test(u), "Must be an http(s) URL");

export const lineSchema = z.object({
  /** numeric product id or product slug */
  product: z.union([z.number().int().positive(), z.string().trim().min(1).max(120)]),
  /** variant id or SKU */
  variant: z.string().trim().max(120).optional(),
  color: z.string().trim().max(60).optional(),
  size: z.string().trim().max(60).optional(),
  quantity: z.number().int().min(1).max(1000),
  designId: z.string().trim().max(60).optional(),
  designUrl: httpUrl.optional(),
});
export type CartLine = z.infer<typeof lineSchema>;

export const customerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z.string().trim().min(7).max(30),
});

export const shippingSchema = z.object({
  line1: z.string().trim().min(3).max(200),
  line2: z.string().trim().max(200).optional(),
  state: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(80),
});

export interface NewOrderInput {
  userId?: string;
  partnerId?: string;
  partnerReference?: string;
  customer: z.infer<typeof customerSchema>;
  shipping: z.infer<typeof shippingSchema>;
  /** Legacy field, ignored: delivery is always GIG Logistics. */
  deliveryMethod?: DeliveryMethod;
  paymentProvider?: PaymentProvider;
  promoCode?: string;
  notes?: string;
  items: CartLine[];
  /** Partner orders are invoiced instead of paid at checkout. */
  invoiced?: boolean;
}

/* -------------------------------- pricing -------------------------------- */

const isNumeric = (v: string | number) => /^\d+$/.test(String(v));

interface PricedLine {
  productId: number;
  variantId: string;
  name: string;
  color: string;
  size: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  weightGrams: number;
  designId?: string;
  designUrl?: string;
}

async function priceLines(items: CartLine[], userId?: string): Promise<PricedLine[]> {
  const ids = items.filter((i) => isNumeric(i.product)).map((i) => Number(i.product));
  const slugs = items.filter((i) => !isNumeric(i.product)).map((i) => String(i.product));

  const products = await prisma.product.findMany({
    where: { active: true, OR: [{ id: { in: ids } }, { slug: { in: slugs } }] },
    include: { variants: true },
  });

  const designIds = items.map((i) => i.designId).filter((d): d is string => !!d);
  const designs = designIds.length
    ? await prisma.design.findMany({ where: { id: { in: designIds }, userId: userId ?? "__none__" }, select: { id: true } })
    : [];
  const ownedDesigns = new Set(designs.map((d) => d.id));

  const lines: PricedLine[] = items.map((item) => {
    const product = products.find((p) => (isNumeric(item.product) ? p.id === Number(item.product) : p.slug === item.product));
    if (!product) throw new HttpError(400, `Unknown or unavailable product: ${item.product}`);
    if (product.status === ProductStatus.COMING_SOON) throw new HttpError(409, `"${product.name}" is coming soon and can't be ordered yet`);
    if (product.status === ProductStatus.OUT_OF_STOCK) throw new HttpError(409, `"${product.name}" is out of stock`);

    let variant;
    if (item.variant) {
      variant = product.variants.find((v) => v.id === item.variant || v.sku === item.variant);
    } else if (item.color || item.size) {
      variant = product.variants.find(
        (v) =>
          (!item.color || v.color.toLowerCase() === item.color.toLowerCase()) &&
          (!item.size || v.size.toLowerCase() === item.size.toLowerCase()),
      );
    } else if (product.variants.length === 1) {
      variant = product.variants[0];
    }
    if (!variant) throw new HttpError(400, `Choose a valid color/size for "${product.name}"`);

    if (item.designId && !ownedDesigns.has(item.designId)) throw new HttpError(400, "Design not found");
    const hasDesign = !!(item.designId || item.designUrl);

    return {
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      color: variant.color,
      size: variant.size,
      sku: variant.sku,
      unitPrice: product.price + (hasDesign ? product.customizationFee : 0),
      quantity: item.quantity,
      weightGrams: product.weightGrams,
      designId: item.designId,
      designUrl: item.designUrl,
    };
  });

  // Stock check across the whole cart (the same variant may appear on several lines).
  const wanted = new Map<string, number>();
  for (const l of lines) wanted.set(l.variantId, (wanted.get(l.variantId) ?? 0) + l.quantity);
  for (const product of products) {
    for (const v of product.variants) {
      const qty = wanted.get(v.id);
      if (qty && qty > v.stock) {
        throw new HttpError(409, `Not enough stock for ${product.name} (${v.color}, ${v.size}). Available: ${v.stock}`);
      }
    }
  }
  return lines;
}

/* ------------------------------ order creation ---------------------------- */

export interface Quote {
  lines: PricedLine[];
  subtotal: number;
  shippingFee: number;
  /** true until the customer has given a delivery address (GIG Logistics prices by destination). */
  shippingPending: boolean;
  deliveryEta: string | null;
  estimatedDelivery: Date | null;
  shippingSource: "GIGL" | "FALLBACK" | null;
  discount: number;
  total: number;
  promoId: string | null;
  promoCode: string | null;
}

/** Prices a cart on the server: product prices, stock, shipping and promo code. Creates nothing. */
export async function quoteOrder(input: {
  items: CartLine[];
  userId?: string;
  shipping?: ShippingAddress;
  promoCode?: string;
}): Promise<Quote> {
  const lines = await priceLines(input.items, input.userId);
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);

  let shippingFee = 0;
  let deliveryEta: string | null = null;
  let estimatedDelivery: Date | null = null;
  let shippingSource: Quote["shippingSource"] = null;
  if (input.shipping) {
    const sq = await quoteShipping(
      input.shipping,
      lines.map((l) => ({ name: l.name, quantity: l.quantity, weightGrams: l.weightGrams })),
    );
    shippingFee = sq.fee;
    deliveryEta = sq.etaText;
    estimatedDelivery = sq.estimatedDelivery;
    shippingSource = sq.source;
  }

  let discount = 0;
  let promoId: string | null = null;
  let promoCode: string | null = null;
  if (input.promoCode) {
    const promo = await prisma.promoCode.findUnique({ where: { code: input.promoCode.trim().toUpperCase() } });
    const valid =
      promo &&
      promo.active &&
      (!promo.expiresAt || promo.expiresAt > new Date()) &&
      (promo.maxUses === null || promo.uses < promo.maxUses);
    if (!promo || !valid) throw new HttpError(400, "Invalid or expired promo code");
    discount = promo.percentOff
      ? Math.floor((subtotal * promo.percentOff) / 100)
      : Math.min(promo.amountOff ?? 0, subtotal);
    promoId = promo.id;
    promoCode = promo.code;
  }

  return {
    lines,
    subtotal,
    shippingFee,
    shippingPending: !input.shipping,
    deliveryEta,
    estimatedDelivery,
    shippingSource,
    discount,
    total: subtotal - discount + shippingFee,
    promoId,
    promoCode,
  };
}

export async function createOrder(input: NewOrderInput): Promise<OrderFull> {
  const { lines, subtotal, shippingFee, discount, total, promoId, promoCode, deliveryEta, estimatedDelivery, shippingSource } =
    await quoteOrder({ ...input, shipping: input.shipping });
  const invoiced = !!input.invoiced;

  return prisma.$transaction(async (tx) => {
    if (promoId) {
      const promo = await tx.promoCode.findUniqueOrThrow({ where: { id: promoId } });
      if (promo.maxUses !== null && promo.uses >= promo.maxUses) throw new HttpError(400, "Invalid or expired promo code");
      await tx.promoCode.update({ where: { id: promoId }, data: { uses: { increment: 1 } } });
    }

    const counter = await tx.counter.upsert({
      where: { key: "order" },
      update: { value: { increment: 1 } },
      create: { key: "order", value: 1001 },
    });

    if (invoiced) await reserveStock(tx, lines);

    return tx.order.create({
      data: {
        orderNumber: `AP-${new Date().getFullYear()}-${counter.value}`,
        userId: input.userId,
        partnerId: input.partnerId,
        partnerReference: input.partnerReference,
        email: input.customer.email,
        name: input.customer.name,
        phone: input.customer.phone,
        addressLine1: input.shipping.line1,
        addressLine2: input.shipping.line2,
        state: input.shipping.state,
        city: input.shipping.city,
        subtotal,
        shippingFee,
        discount,
        total,
        promoCode,
        notes: input.notes,
        paymentProvider: input.paymentProvider,
        status: invoiced ? OrderStatus.RECEIVED : OrderStatus.PENDING_PAYMENT,
        paymentStatus: invoiced ? PaymentStatus.INVOICED : PaymentStatus.UNPAID,
        estimatedDelivery,
        deliveryEta,
        shippingSource,
        items: {
          create: lines.map((l) => ({
            productId: l.productId,
            variantId: l.variantId,
            name: l.name,
            color: l.color,
            size: l.size,
            sku: l.sku,
            unitPrice: l.unitPrice,
            quantity: l.quantity,
            designId: l.designId,
            designUrl: l.designUrl,
          })),
        },
        events: {
          create: [
            {
              status: invoiced ? OrderStatus.RECEIVED : OrderStatus.PENDING_PAYMENT,
              note: invoiced ? "Order received" : "Order placed, awaiting payment",
            },
          ],
        },
      },
      include: orderInclude,
    });
  });
}

/* --------------------------------- stock --------------------------------- */

type Tx = Prisma.TransactionClient;
type StockLine = { variantId: string | null; quantity: number };

async function reserveStock(tx: Tx, lines: StockLine[]) {
  for (const l of lines) {
    if (!l.variantId) continue;
    const res = await tx.productVariant.updateMany({
      where: { id: l.variantId, stock: { gte: l.quantity } },
      data: { stock: { decrement: l.quantity } },
    });
    // Another order took the stock first: clamp at zero rather than going negative.
    if (res.count === 0) await tx.productVariant.updateMany({ where: { id: l.variantId }, data: { stock: 0 } });
  }
}

async function releaseStock(tx: Tx, lines: StockLine[]) {
  for (const l of lines) {
    if (!l.variantId) continue;
    await tx.productVariant.updateMany({ where: { id: l.variantId }, data: { stock: { increment: l.quantity } } });
  }
}

/* ------------------------------ state changes ---------------------------- */

const statusLabels: Record<OrderStatus, string> = {
  PENDING_PAYMENT: "Awaiting payment",
  RECEIVED: "Order received",
  PRINTING: "Now printing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

/** Idempotent: safe to call from the redirect verify, the webhook, or both. */
export async function markOrderPaid(orderId: string, reference?: string): Promise<boolean> {
  const order = await prisma.$transaction(async (tx) => {
    const res = await tx.order.updateMany({
      where: { id: orderId, status: OrderStatus.PENDING_PAYMENT, paymentStatus: { not: PaymentStatus.PAID } },
      data: { paymentStatus: PaymentStatus.PAID, status: OrderStatus.RECEIVED },
    });
    if (res.count === 0) return null;
    const full = await tx.order.findUniqueOrThrow({ where: { id: orderId }, include: orderInclude });
    await reserveStock(tx, full.items);
    await tx.orderEvent.create({
      data: { orderId, status: OrderStatus.RECEIVED, note: reference ? `Payment confirmed (${reference})` : "Payment confirmed" },
    });
    return full;
  });

  if (!order) return false;
  void bookShipment(order.id);
  void sendMail({
    to: order.email,
    subject: `Order ${order.orderNumber} confirmed`,
    text: `Hi ${order.name},\n\nThanks for your order! We've received your payment of ₦${order.total.toLocaleString("en-NG")} and will start printing shortly.\n\nTrack it any time: ${env.CLIENT_URL.split(",")[0]}/tracking\nOrder number: ${order.orderNumber}\n\n— AfrPrint`,
  });
  return true;
}

/**
 * Books the delivery with GIG Logistics once an order is paid. Never throws: on failure the error is saved on
 * the order (shown in the admin panel) so it can be retried with one click.
 */
export async function bookShipment(orderId: string): Promise<{ ok: boolean; error?: string }> {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: { include: { product: true } } } });
  if (!order) return { ok: false, error: "Order not found" };
  if (order.trackingNumber) return { ok: true };
  try {
    const waybill = await createGiglShipment({
      orderNumber: order.orderNumber,
      receiver: { name: order.name, phone: order.phone, email: order.email },
      address: { line1: order.addressLine1, line2: order.addressLine2 ?? undefined, city: order.city, state: order.state },
      items: order.items.map((i) => ({ name: i.name, quantity: i.quantity, weightGrams: i.product?.weightGrams ?? 500 })),
    });
    await prisma.$transaction([
      prisma.order.update({ where: { id: orderId }, data: { trackingNumber: waybill, shipmentError: null } }),
      prisma.orderEvent.create({ data: { orderId, status: order.status, note: `GIG Logistics shipment booked (${waybill})` } }),
    ]);
    return { ok: true };
  } catch (err) {
    const message = (err as Error).message.slice(0, 400);
    console.error(`GIG shipment failed for ${order.orderNumber}:`, message);
    await prisma.order.update({ where: { id: orderId }, data: { shipmentError: message } }).catch(() => {});
    return { ok: false, error: message };
  }
}

export async function setOrderStatus(
  orderId: string,
  status: OrderStatus,
  opts: { note?: string; trackingNumber?: string } = {},
) {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order) throw new HttpError(404, "Order not found");
  if (order.status === OrderStatus.DELIVERED || order.status === OrderStatus.CANCELLED) {
    throw new HttpError(409, `Order is already ${order.status.toLowerCase()}`);
  }
  const paid = order.paymentStatus === PaymentStatus.PAID || order.paymentStatus === PaymentStatus.INVOICED;
  if (!paid && status !== OrderStatus.CANCELLED && status !== OrderStatus.PENDING_PAYMENT) {
    throw new HttpError(409, "Order has not been paid yet");
  }

  const updated = await prisma.$transaction(async (tx) => {
    if (status === OrderStatus.CANCELLED && paid) await releaseStock(tx, order.items);
    await tx.orderEvent.create({ data: { orderId, status, note: opts.note ?? statusLabels[status] } });
    return tx.order.update({
      where: { id: orderId },
      data: { status, ...(opts.trackingNumber ? { trackingNumber: opts.trackingNumber } : {}) },
      include: orderInclude,
    });
  });

  void sendMail({
    to: updated.email,
    subject: `Order ${updated.orderNumber}: ${statusLabels[status]}`,
    text: `Hi ${updated.name},\n\nYour order ${updated.orderNumber} is now: ${statusLabels[status]}.${
      updated.trackingNumber ? `\nTracking number: ${updated.trackingNumber}` : ""
    }\n\n— AfrPrint`,
  });
  void notifyPartner(updated.partnerId, "order.updated", serializePartnerOrder(updated));
  return updated;
}

/* ----------------------------- lookups / output --------------------------- */

const digits = (s: string) => s.replace(/\D/g, "");

/** Guests prove ownership with the email or phone used at checkout. */
export async function findOrderForContact(orderNumber: string, contact: string) {
  const order = await prisma.order.findUnique({
    where: { orderNumber: orderNumber.trim().toUpperCase() },
    include: orderInclude,
  });
  if (!order) return null;
  const c = contact.trim();
  const emailMatch = c.includes("@") && c.toLowerCase() === order.email.toLowerCase();
  const phoneMatch = !c.includes("@") && digits(c).length >= 9 && digits(order.phone).slice(-9) === digits(c).slice(-9);
  return emailMatch || phoneMatch ? order : null;
}

export function serializeOrder(o: OrderFull) {
  return {
    id: o.id,
    orderNumber: o.orderNumber,
    status: o.status,
    paymentStatus: o.paymentStatus,
    paymentProvider: o.paymentProvider,
    deliveryEta: o.deliveryEta,
    shippingSource: o.shippingSource,
    customer: { name: o.name, email: o.email, phone: o.phone },
    shipping: { line1: o.addressLine1, line2: o.addressLine2, state: o.state, city: o.city },
    items: o.items.map((i) => ({
      id: i.id,
      productId: i.productId,
      name: i.name,
      color: i.color,
      size: i.size,
      sku: i.sku,
      unitPrice: i.unitPrice,
      quantity: i.quantity,
      lineTotal: i.unitPrice * i.quantity,
      designId: i.designId,
      designUrl: i.designUrl,
    })),
    subtotal: o.subtotal,
    shippingFee: o.shippingFee,
    discount: o.discount,
    promoCode: o.promoCode,
    total: o.total,
    trackingNumber: o.trackingNumber,
    estimatedDelivery: o.estimatedDelivery,
    createdAt: o.createdAt,
    timeline: o.events.map((e) => ({ status: e.status, note: e.note, at: e.createdAt })),
  };
}

export function serializePartnerOrder(o: OrderFull) {
  return {
    id: o.id,
    order_number: o.orderNumber,
    status: o.status === "PENDING_PAYMENT" ? "pending" : o.status.toLowerCase(),
    partner_reference: o.partnerReference,
    items: o.items.map((i) => ({
      product_id: i.productId,
      variant_id: i.sku,
      color: i.color,
      size: i.size,
      quantity: i.quantity,
      unit_price: i.unitPrice,
      design_url: i.designUrl,
    })),
    subtotal: o.subtotal,
    shipping_fee: o.shippingFee,
    total_amount: o.total,
    tracking_number: o.trackingNumber,
    estimated_delivery: o.estimatedDelivery?.toISOString().slice(0, 10) ?? null,
    created_at: o.createdAt.toISOString(),
  };
}
