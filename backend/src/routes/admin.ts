import { Router } from "express";
import { OrderStatus, PartnerStatus, Prisma, Role } from "@prisma/client";
import { z } from "zod";
import { ah, HttpError, parsePage, slugify } from "../lib/http";
import { prisma } from "../lib/prisma";
import { requireRole } from "../middleware/auth";
import { orderInclude, serializeOrder, setOrderStatus } from "../services/orders";
import { sendMail } from "../services/mail";
import fs from "node:fs";
import path from "node:path";
import { UPLOAD_DIR, uploadDto } from "./uploads";

/** Everything under /api/admin requires an ADMIN user. */
export const adminRouter = Router();
adminRouter.use(requireRole(Role.ADMIN));

const pctChange = (current: number, previous: number) =>
  previous === 0 ? (current > 0 ? 100 : 0) : Math.round(((current - previous) / previous) * 100);

/* --------------------------------- stats ---------------------------------- */

adminRouter.get(
  "/stats",
  ah(async (_req, res) => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const [ordersTotal, ordersThis, ordersPrev, stock, categories, uploadsTotal, uploadsThis, uploadsPrev] =
      await Promise.all([
        prisma.order.count(),
        prisma.order.count({ where: { createdAt: { gte: monthStart } } }),
        prisma.order.count({ where: { createdAt: { gte: prevMonthStart, lt: monthStart } } }),
        prisma.productVariant.aggregate({ _sum: { stock: true } }),
        prisma.product.groupBy({ by: ["category"], where: { active: true } }),
        prisma.upload.count(),
        prisma.upload.count({ where: { createdAt: { gte: monthStart } } }),
        prisma.upload.count({ where: { createdAt: { gte: prevMonthStart, lt: monthStart } } }),
      ]);

    res.json({
      totalOrders: { value: ordersTotal, changePct: pctChange(ordersThis, ordersPrev) },
      activeInventory: { value: stock._sum.stock ?? 0, categories: categories.length },
      customerUploads: { value: uploadsTotal, changePct: pctChange(uploadsThis, uploadsPrev) },
    });
  }),
);

/* --------------------------------- orders --------------------------------- */

const orderWhere = (query: Record<string, unknown>): Prisma.OrderWhereInput => {
  const search = typeof query.search === "string" ? query.search.trim() : "";
  const status = z.nativeEnum(OrderStatus).safeParse(typeof query.status === "string" ? query.status.toUpperCase() : "");
  return {
    ...(status.success ? { status: status.data } : {}),
    ...(search
      ? {
          OR: [
            { orderNumber: { contains: search, mode: "insensitive" } },
            { name: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
  };
};

adminRouter.get(
  "/orders",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query);
    const where = orderWhere(req.query);
    const [total, rows] = await Promise.all([
      prisma.order.count({ where }),
      prisma.order.findMany({ where, include: orderInclude, orderBy: { createdAt: "desc" }, skip, take: limit }),
    ]);
    res.json({ data: rows.map(serializeOrder), pagination: { page, limit, total } });
  }),
);

/** "Export Data" button. Cells that start with = + - @ are prefixed to block spreadsheet formula injection. */
const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

adminRouter.get(
  "/orders/export.csv",
  ah(async (req, res) => {
    const rows = await prisma.order.findMany({
      where: orderWhere(req.query),
      orderBy: { createdAt: "desc" },
      take: 10000,
    });
    const header = ["Order", "Date", "Customer", "Email", "Phone", "City", "State", "Status", "Payment", "Total (NGN)"];
    const lines = rows.map((o) =>
      [o.orderNumber, o.createdAt.toISOString(), o.name, o.email, o.phone, o.city, o.state, o.status, o.paymentStatus, o.total]
        .map(csvCell)
        .join(","),
    );
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="afrprint-orders.csv"');
    res.send([header.map(csvCell).join(","), ...lines].join("\r\n"));
  }),
);

adminRouter.get(
  "/orders/:id",
  ah(async (req, res) => {
    const order = await prisma.order.findFirst({
      where: { OR: [{ id: req.params.id }, { orderNumber: req.params.id.toUpperCase() }] },
      include: orderInclude,
    });
    if (!order) throw new HttpError(404, "Order not found");
    res.json({ order: serializeOrder(order) });
  }),
);

adminRouter.patch(
  "/orders/:id/status",
  ah(async (req, res) => {
    const body = z
      .object({
        status: z.nativeEnum(OrderStatus),
        note: z.string().trim().max(500).optional(),
        trackingNumber: z.string().trim().max(100).optional(),
      })
      .parse(req.body);
    const order = await prisma.order.findFirst({
      where: { OR: [{ id: req.params.id }, { orderNumber: req.params.id.toUpperCase() }] },
      select: { id: true },
    });
    if (!order) throw new HttpError(404, "Order not found");
    const updated = await setOrderStatus(order.id, body.status, body);
    res.json({ order: serializeOrder(updated) });
  }),
);

/* -------------------------------- inventory ------------------------------- */

const stockStatus = (stock: number, lowAt: number) =>
  stock <= 0 ? "Out of Stock" : stock <= lowAt ? "Low Stock" : "In Stock";

adminRouter.get(
  "/inventory",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query, 50, 200);
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const where: Prisma.ProductVariantWhereInput = search
      ? {
          OR: [
            { sku: { contains: search, mode: "insensitive" } },
            { product: { name: { contains: search, mode: "insensitive" } } },
          ],
        }
      : {};
    const [total, rows] = await Promise.all([
      prisma.productVariant.count({ where }),
      prisma.productVariant.findMany({
        where,
        include: { product: { select: { id: true, name: true, category: true } } },
        orderBy: [{ productId: "asc" }, { color: "asc" }, { size: "asc" }],
        skip,
        take: limit,
      }),
    ]);
    res.json({
      data: rows.map((v) => ({
        variantId: v.id,
        productId: v.product.id,
        product: `${v.product.name} (${v.color}, ${v.size})`,
        sku: v.sku,
        category: v.product.category,
        stock: v.stock,
        status: stockStatus(v.stock, v.lowStockAt),
      })),
      pagination: { page, limit, total },
    });
  }),
);

/** "Add Stock": send { add: 50 } to increment, or { set: 120 } to overwrite after a stock-take. */
adminRouter.patch(
  "/inventory/:variantId",
  ah(async (req, res) => {
    const body = z
      .object({
        add: z.number().int().min(-100000).max(100000).optional(),
        set: z.number().int().min(0).max(1000000).optional(),
        lowStockAt: z.number().int().min(0).max(100000).optional(),
      })
      .refine((b) => (b.add === undefined) !== (b.set === undefined) || b.lowStockAt !== undefined, {
        message: 'Send either "add" or "set" (not both)',
      })
      .parse(req.body);

    const current = await prisma.productVariant.findUnique({ where: { id: req.params.variantId } });
    if (!current) throw new HttpError(404, "Variant not found");
    const nextStock = body.set ?? (body.add !== undefined ? current.stock + body.add : current.stock);
    if (nextStock < 0) throw new HttpError(400, "Stock cannot go below zero");

    const v = await prisma.productVariant.update({
      where: { id: current.id },
      data: { stock: nextStock, ...(body.lowStockAt !== undefined ? { lowStockAt: body.lowStockAt } : {}) },
    });
    res.json({ variantId: v.id, sku: v.sku, stock: v.stock, status: stockStatus(v.stock, v.lowStockAt) });
  }),
);

/* -------------------------------- products -------------------------------- */

const variantInput = z.object({
  sku: z.string().trim().min(2).max(60),
  color: z.string().trim().min(1).max(60).default("Default"),
  size: z.string().trim().min(1).max(60).default("One Size"),
  stock: z.number().int().min(0).max(1000000).default(0),
});

const productInput = z.object({
  name: z.string().trim().min(2).max(150),
  category: z.string().trim().min(2).max(80),
  spec: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5000).optional(),
  price: z.number().int().min(0).max(100_000_000),
  customizationFee: z.number().int().min(0).max(10_000_000).default(0),
  image: z.string().url().max(500),
  printAreas: z.array(z.string().trim().min(1).max(40)).max(10).default(["front"]),
  active: z.boolean().default(true),
  variants: z.array(variantInput).min(1).max(100),
});

adminRouter.post(
  "/products",
  ah(async (req, res) => {
    const { variants, ...body } = productInput.parse(req.body);
    let slug = slugify(body.name);
    if (await prisma.product.findUnique({ where: { slug } })) slug = `${slug}-${Date.now().toString(36)}`;
    const product = await prisma.product.create({
      data: { ...body, slug, variants: { create: variants } },
      include: { variants: true },
    });
    res.status(201).json({ product });
  }),
);

adminRouter.patch(
  "/products/:id",
  ah(async (req, res) => {
    const { variants: _ignored, ...body } = productInput.partial().parse(req.body);
    const product = await prisma.product.update({ where: { id: Number(req.params.id) }, data: body });
    res.json({ product });
  }),
);

/* --------------------------------- uploads -------------------------------- */

adminRouter.get(
  "/uploads",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query, 30, 100);
    const [total, rows] = await Promise.all([
      prisma.upload.count(),
      prisma.upload.findMany({
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
    ]);
    res.json({
      data: rows.map((u) => ({ ...uploadDto(u), user: u.user })),
      pagination: { page, limit, total },
    });
  }),
);

adminRouter.delete(
  "/uploads/:id",
  ah(async (req, res) => {
    const record = await prisma.upload.findUnique({ where: { id: req.params.id } });
    if (!record) throw new HttpError(404, "Upload not found");
    await prisma.upload.delete({ where: { id: record.id } });
    fs.rmSync(path.join(UPLOAD_DIR, record.filename), { force: true });
    res.json({ ok: true });
  }),
);

/* -------------------------------- partners -------------------------------- */

adminRouter.get(
  "/partners",
  ah(async (req, res) => {
    const status = z.nativeEnum(PartnerStatus).safeParse(typeof req.query.status === "string" ? req.query.status.toUpperCase() : "");
    const partners = await prisma.partner.findMany({
      where: status.success ? { status: status.data } : {},
      include: { user: { select: { name: true, email: true } }, _count: { select: { orders: true } } },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    res.json({
      data: partners.map((p) => ({
        id: p.id,
        businessName: p.businessName,
        website: p.website,
        platform: p.platform,
        monthlyVolume: p.monthlyVolume,
        description: p.description,
        status: p.status,
        tier: p.tier,
        contact: p.user,
        orders: p._count.orders,
        createdAt: p.createdAt,
      })),
    });
  }),
);

adminRouter.patch(
  "/partners/:id",
  ah(async (req, res) => {
    const body = z
      .object({ status: z.nativeEnum(PartnerStatus).optional(), tier: z.string().trim().min(1).max(40).optional() })
      .parse(req.body);
    const partner = await prisma.partner.update({
      where: { id: req.params.id },
      data: body,
      include: { user: { select: { name: true, email: true } } },
    });
    if (body.status === PartnerStatus.APPROVED) {
      void sendMail({
        to: partner.user.email,
        subject: "Your AfrPrint partner account is approved",
        text: `Hi ${partner.user.name},\n\nYour partner account is approved. Sign in and create your API key from the partner dashboard.\n\n— AfrPrint`,
      });
    }
    // Suspended/rejected partners lose API access immediately because requireApiKey checks status.
    res.json({ partner: { id: partner.id, status: partner.status, tier: partner.tier } });
  }),
);

/* ---------------------------------- promos -------------------------------- */

adminRouter.post(
  "/promos",
  ah(async (req, res) => {
    const body = z
      .object({
        code: z.string().trim().toUpperCase().min(3).max(40).regex(/^[A-Z0-9_-]+$/),
        percentOff: z.number().int().min(1).max(100).optional(),
        amountOff: z.number().int().min(1).max(10_000_000).optional(),
        maxUses: z.number().int().min(1).optional(),
        expiresAt: z.coerce.date().optional(),
      })
      .refine((b) => (b.percentOff === undefined) !== (b.amountOff === undefined), {
        message: 'Provide either "percentOff" or "amountOff"',
      })
      .parse(req.body);
    const promo = await prisma.promoCode.create({ data: body });
    res.status(201).json({ promo });
  }),
);

adminRouter.get(
  "/messages",
  ah(async (_req, res) => {
    const data = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    res.json({ data });
  }),
);
