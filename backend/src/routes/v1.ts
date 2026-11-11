import { Router } from "express";
import rateLimit from "express-rate-limit";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { ah, HttpError, parsePage } from "../lib/http";
import { prisma } from "../lib/prisma";
import { requireApiKey } from "../middleware/auth";
import { createOrder, orderInclude, serializePartnerOrder } from "../services/orders";
import { notifyPartner } from "../services/webhooks";

/**
 * Public partner API, as documented on /api-docs:
 *   GET  /v1/products, GET /v1/products/:id
 *   POST /v1/orders,   GET /v1/orders/:id
 * Auth: X-API-Key header.
 */
export const v1Router = Router();

v1Router.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    keyGenerator: (req) => req.header("x-api-key") ?? req.ip ?? "anon",
    message: { error: "Rate limit exceeded" },
  }),
  requireApiKey,
);

const withVariants = { variants: { orderBy: [{ color: "asc" }, { size: "asc" }] } } satisfies Prisma.ProductInclude;
type ProductFull = Prisma.ProductGetPayload<{ include: typeof withVariants }>;

function partnerProduct(p: ProductFull) {
  const byColor = new Map<string, { color: string; sizes: string[]; skus: Record<string, string> }>();
  for (const v of p.variants) {
    const entry = byColor.get(v.color) ?? { color: v.color, sizes: [], skus: {} };
    entry.sizes.push(v.size);
    entry.skus[v.size] = v.sku; // pass as variant_id when ordering
    byColor.set(v.color, entry);
  }
  return {
    id: p.slug,
    name: p.name,
    category: p.category,
    base_price: p.price,
    customization_fee: p.customizationFee,
    variants: [...byColor.values()],
    print_areas: p.printAreas,
  };
}

v1Router.get(
  "/products",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query, 20, 100);
    const where = { active: true };
    const [total, rows] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({ where, include: withVariants, orderBy: { id: "asc" }, skip, take: limit }),
    ]);
    res.json({ data: rows.map(partnerProduct), pagination: { page, total } });
  }),
);

v1Router.get(
  "/products/:id",
  ah(async (req, res) => {
    const ref = req.params.id;
    const product = await prisma.product.findFirst({
      where: { active: true, ...(/^\d+$/.test(ref) ? { id: Number(ref) } : { slug: ref }) },
      include: withVariants,
    });
    if (!product) throw new HttpError(404, "Product not found");
    res.json({ data: partnerProduct(product) });
  }),
);

const addressSchema = z.object({
  recipient_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().toLowerCase().email().max(254).optional(),
  line1: z.string().trim().min(3).max(200),
  line2: z.string().trim().max(200).optional(),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(60),
});

const itemSchema = z.object({
  product_id: z.string().trim().min(1).max(120),
  variant_id: z.string().trim().max(120).optional(),
  color: z.string().trim().max(60).optional(),
  size: z.string().trim().max(60).optional(),
  quantity: z.number().int().min(1).max(1000),
  design_url: z.string().url().max(500).optional(),
});

const orderSchema = z
  .object({
    // Single-item shorthand from the docs...
    product_id: z.string().trim().min(1).max(120).optional(),
    variant_id: z.string().trim().max(120).optional(),
    color: z.string().trim().max(60).optional(),
    size: z.string().trim().max(60).optional(),
    design_url: z.string().url().max(500).optional(),
    quantity: z.number().int().min(1).max(1000).optional(),
    // ...or several items in one order.
    items: z.array(itemSchema).min(1).max(50).optional(),
    shipping_address: addressSchema,
    delivery_method: z.enum(["standard", "express"]).default("standard"),
    partner_reference: z.string().trim().min(1).max(120).optional(),
  })
  .refine((o) => o.items || (o.product_id && o.quantity), {
    message: "Provide product_id and quantity, or an items array",
  });

v1Router.post(
  "/orders",
  ah(async (req, res) => {
    const partner = req.partner!;
    const body = orderSchema.parse(req.body);

    if (body.partner_reference) {
      const existing = await prisma.order.findUnique({
        where: { partnerId_partnerReference: { partnerId: partner.id, partnerReference: body.partner_reference } },
        include: orderInclude,
      });
      if (existing) return res.status(200).json(serializePartnerOrder(existing)); // idempotent retry
    }

    const items = (
      body.items ?? [
        {
          product_id: body.product_id!,
          variant_id: body.variant_id,
          color: body.color,
          size: body.size,
          quantity: body.quantity!,
          design_url: body.design_url,
        },
      ]
    ).map((i) => ({
      product: i.product_id,
      variant: i.variant_id,
      color: i.color,
      size: i.size,
      quantity: i.quantity,
      designUrl: i.design_url,
    }));
    const a = body.shipping_address;

    try {
      const order = await createOrder({
        partnerId: partner.id,
        partnerReference: body.partner_reference,
        invoiced: true,
        customer: { name: a.recipient_name, email: a.email ?? `partner+${partner.id}@afrprint.invalid`, phone: a.phone },
        shipping: { line1: a.line1, line2: a.line2, city: a.city, state: a.state },
        deliveryMethod: body.delivery_method === "express" ? "EXPRESS" : "STANDARD",
        items,
      });
      const payload = serializePartnerOrder(order);
      void notifyPartner(partner.id, "order.created", payload);
      res.status(201).json(payload);
    } catch (err) {
      // Two concurrent requests with the same partner_reference: return the winner.
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002" && body.partner_reference) {
        const existing = await prisma.order.findUnique({
          where: { partnerId_partnerReference: { partnerId: partner.id, partnerReference: body.partner_reference } },
          include: orderInclude,
        });
        if (existing) return res.status(200).json(serializePartnerOrder(existing));
      }
      throw err;
    }
  }),
);

v1Router.get(
  "/orders/:id",
  ah(async (req, res) => {
    const order = await prisma.order.findFirst({
      where: {
        partnerId: req.partner!.id,
        OR: [{ id: req.params.id }, { orderNumber: req.params.id.toUpperCase() }, { partnerReference: req.params.id }],
      },
      include: orderInclude,
    });
    if (!order) throw new HttpError(404, "Order not found");
    res.json(serializePartnerOrder(order));
  }),
);
