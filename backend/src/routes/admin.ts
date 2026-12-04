import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import ExcelJS from "exceljs";
import multer from "multer";
import { OrderStatus, PartnerStatus, PaymentStatus, Prisma, Role } from "@prisma/client";
import { z } from "zod";
import { env } from "../config/env";
import { ah, HttpError, parsePage } from "../lib/http";
import { prisma } from "../lib/prisma";
import { requireRole } from "../middleware/auth";
import { bookShipment, orderInclude, serializeOrder, setOrderStatus, type OrderFull } from "../services/orders";
import { sendMail } from "../services/mail";
import { giglConfigured } from "../services/shipping";
import { createProduct, importRow, productFields, syncVariants, variantInput, type ImportRow } from "../services/catalog";
import {
  addCustomersSheet,
  addInventorySheet,
  addOrderItemsSheet,
  addOrdersSheet,
  addProductsSheet,
  buildImportTemplate,
  everythingWorkbook,
  exportOrderInclude,
  exportProductInclude,
  ordersCsv,
} from "../services/exports";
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
  const paidOnly = query.paid === "1" || query.paid === "true";
  const from = typeof query.from === "string" && query.from ? new Date(`${query.from}T00:00:00+01:00`) : null;
  const to = typeof query.to === "string" && query.to ? new Date(`${query.to}T23:59:59.999+01:00`) : null;
  return {
    ...(status.success ? { status: status.data } : {}),
    // "Paid only" hides people who opened checkout but never paid.
    ...(paidOnly ? { paymentStatus: { in: [PaymentStatus.PAID, PaymentStatus.INVOICED] } } : {}),
    ...((from && !Number.isNaN(from.getTime())) || (to && !Number.isNaN(to.getTime()))
      ? {
          createdAt: {
            ...(from && !Number.isNaN(from.getTime()) ? { gte: from } : {}),
            ...(to && !Number.isNaN(to.getTime()) ? { lte: to } : {}),
          },
        }
      : {}),
    ...(search
      ? {
          OR: [
            { orderNumber: { contains: search, mode: "insensitive" } },
            { name: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
            { phone: { contains: search } },
          ],
        }
      : {}),
  };
};

/** Admin view of an order: the customer view plus internal fields (shipment problems, notes). */
const adminOrder = (o: OrderFull) => ({ ...serializeOrder(o), shipmentError: o.shipmentError, notes: o.notes });

adminRouter.get(
  "/orders",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query);
    const where = orderWhere(req.query);
    const [total, rows] = await Promise.all([
      prisma.order.count({ where }),
      prisma.order.findMany({ where, include: orderInclude, orderBy: { createdAt: "desc" }, skip, take: limit }),
    ]);
    res.json({ data: rows.map(adminOrder), pagination: { page, limit, total } });
  }),
);

/* --------------------------------- downloads ------------------------------- */

const MAX_EXPORT_ROWS = 20000;
const stamp = () => new Date().toISOString().slice(0, 10);

async function sendWorkbook(res: import("express").Response, wb: ExcelJS.Workbook, filename: string) {
  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  await wb.xlsx.write(res);
  res.end();
}

const exportOrders = (query: Record<string, unknown>) =>
  prisma.order.findMany({
    where: orderWhere(query),
    include: exportOrderInclude,
    orderBy: { createdAt: "desc" },
    take: MAX_EXPORT_ROWS,
  });
const exportProducts = () => prisma.product.findMany({ include: exportProductInclude, orderBy: { id: "asc" } });

adminRouter.get(
  "/export/orders.xlsx",
  ah(async (req, res) => {
    const wb = new ExcelJS.Workbook();
    const orders = await exportOrders(req.query);
    addOrdersSheet(wb, orders);
    addOrderItemsSheet(wb, orders);
    await sendWorkbook(res, wb, `afrprint-orders-${stamp()}.xlsx`);
  }),
);

/** Kept at the old URL too (the first admin dashboard used it). */
const ordersCsvHandler = ah(async (req, res) => {
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="afrprint-orders-${stamp()}.csv"`);
  res.send(ordersCsv(await exportOrders(req.query)));
});
adminRouter.get("/export/orders.csv", ordersCsvHandler);
adminRouter.get("/orders/export.csv", ordersCsvHandler);

adminRouter.get(
  "/export/products.xlsx",
  ah(async (_req, res) => {
    const wb = new ExcelJS.Workbook();
    const products = await exportProducts();
    addProductsSheet(wb, products);
    addInventorySheet(wb, products);
    await sendWorkbook(res, wb, `afrprint-products-${stamp()}.xlsx`);
  }),
);

adminRouter.get(
  "/export/customers.xlsx",
  ah(async (req, res) => {
    const wb = new ExcelJS.Workbook();
    addCustomersSheet(wb, await exportOrders({ ...req.query, paid: undefined }));
    await sendWorkbook(res, wb, `afrprint-customers-${stamp()}.xlsx`);
  }),
);

/** Everything in one workbook: orders, items to print/pack, customers, products and stock. */
adminRouter.get(
  "/export/all.xlsx",
  ah(async (req, res) => {
    const wb = await everythingWorkbook(await exportOrders(req.query), await exportProducts());
    await sendWorkbook(res, wb, `afrprint-everything-${stamp()}.xlsx`);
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
    res.json({ order: adminOrder(order) });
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
    res.json({ order: adminOrder(updated) });
  }),
);

/** Books (or retries) the GIG Logistics pickup for a paid order. */
adminRouter.post(
  "/orders/:id/gig-shipment",
  ah(async (req, res) => {
    const order = await prisma.order.findFirst({
      where: { OR: [{ id: req.params.id }, { orderNumber: req.params.id.toUpperCase() }] },
    });
    if (!order) throw new HttpError(404, "Order not found");
    if (order.paymentStatus !== PaymentStatus.PAID && order.paymentStatus !== PaymentStatus.INVOICED) {
      throw new HttpError(409, "Order has not been paid yet");
    }
    const result = await bookShipment(order.id);
    const fresh = await prisma.order.findUniqueOrThrow({ where: { id: order.id }, include: orderInclude });
    res.status(result.ok ? 200 : 502).json({ ok: result.ok, error: result.error, order: adminOrder(fresh) });
  }),
);

/** Lets the admin page show what is and isn't connected. */
adminRouter.get("/system", (_req, res) => {
  res.json({
    paystack: !!env.PAYSTACK_SECRET_KEY,
    gigl: giglConfigured(),
    publicUrl: env.PUBLIC_URL,
    fallbackShipping: { ibadan: env.FALLBACK_SHIPPING_IBADAN, interstate: env.FALLBACK_SHIPPING_INTERSTATE },
  });
});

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

const withVariants = { variants: { orderBy: [{ color: "asc" }, { size: "asc" }] } } satisfies Prisma.ProductInclude;

adminRouter.get(
  "/products",
  ah(async (req, res) => {
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const products = await prisma.product.findMany({
      where: search ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { category: { contains: search, mode: "insensitive" } }] } : {},
      include: withVariants,
      orderBy: { id: "asc" },
    });
    res.json({
      data: products.map((p) => ({ ...p, totalStock: p.variants.reduce((n, v) => n + v.stock, 0) })),
    });
  }),
);

adminRouter.get(
  "/products/:id",
  ah(async (req, res) => {
    const product = await prisma.product.findUnique({ where: { id: Number(req.params.id) }, include: withVariants });
    if (!product) throw new HttpError(404, "Product not found");
    res.json({ product });
  }),
);

/** Add a product. Colours, sizes and stock go in `variants`. */
adminRouter.post(
  "/products",
  ah(async (req, res) => {
    const body = productFields.extend({ variants: z.array(variantInput).max(300).default([]) }).parse(req.body);
    const { variants, ...data } = body;
    const product = await createProduct(data, variants);
    res.status(201).json({ product });
  }),
);

/**
 * Edit a product: price, status (Available / Coming soon / Out of stock), photo, text, visibility.
 * If `variants` is sent, the colours / sizes / stock are replaced with exactly that list.
 */
adminRouter.patch(
  "/products/:id",
  ah(async (req, res) => {
    const id = Number(req.params.id);
    const { variants, ...data } = productFields
      .partial()
      .extend({ variants: z.array(variantInput).max(300).optional() })
      .parse(req.body);
    if (!(await prisma.product.findUnique({ where: { id }, select: { id: true } }))) throw new HttpError(404, "Product not found");
    const product = await prisma.$transaction(async (tx) => {
      if (Object.keys(data).length) await tx.product.update({ where: { id }, data });
      if (variants) await syncVariants(tx, id, variants);
      return tx.product.findUniqueOrThrow({ where: { id }, include: withVariants });
    });
    res.json({ product });
  }),
);

/** Products are hidden, not deleted, so past orders keep their history. */
adminRouter.delete(
  "/products/:id",
  ah(async (req, res) => {
    const id = Number(req.params.id);
    const product = await prisma.product.update({ where: { id }, data: { active: false } }).catch(() => null);
    if (!product) throw new HttpError(404, "Product not found");
    res.json({ ok: true, note: "Product hidden from the website. Tick 'Visible' to show it again." });
  }),
);

/* ---- product photos ---- */

const IMAGE_TYPES: Record<string, string> = { "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp" };
const photoUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) =>
    IMAGE_TYPES[file.mimetype] ? cb(null, true) : cb(new HttpError(400, "Photos must be JPG, PNG or WebP")),
});

const looksLike = (buf: Buffer, mime: string) =>
  (mime === "image/png" && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) ||
  (mime === "image/jpeg" && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) ||
  (mime === "image/webp" && buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP");

adminRouter.post(
  "/product-image",
  photoUpload.single("file"),
  ah(async (req, res) => {
    const file = req.file;
    if (!file) throw new HttpError(400, 'No photo received (send multipart field "file")');
    if (!looksLike(file.buffer, file.mimetype)) throw new HttpError(400, "File contents do not match a JPG, PNG or WebP photo");
    const filename = `${crypto.randomBytes(16).toString("hex")}${IMAGE_TYPES[file.mimetype]}`;
    fs.writeFileSync(path.join(UPLOAD_DIR, filename), file.buffer);
    const record = await prisma.upload.create({
      data: {
        userId: req.user!.id,
        filename,
        originalName: path.basename(file.originalname).slice(0, 200),
        mimeType: file.mimetype,
        size: file.size,
      },
    });
    res.status(201).json({ upload: uploadDto(record) });
  }),
);

/* ---- bulk import from Excel / CSV ---- */

adminRouter.get(
  "/import/template.xlsx",
  ah(async (_req, res) => {
    await sendWorkbook(res, buildImportTemplate(), "afrprint-product-import-template.xlsx");
  }),
);

const importUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } });

const cellText = (v: ExcelJS.CellValue): string => {
  if (v === null || v === undefined) return "";
  if (typeof v === "object") {
    if ("text" in v) return String((v as { text: unknown }).text ?? "").trim();
    if ("result" in v) return String((v as { result: unknown }).result ?? "").trim();
    if (v instanceof Date) return v.toISOString();
    if ("richText" in v) return (v as ExcelJS.CellRichTextValue).richText.map((t) => t.text).join("").trim();
  }
  return String(v).trim();
};

const HEADERS: Record<string, keyof ImportRow> = {
  "product id": "id",
  id: "id",
  name: "name",
  "product name": "name",
  category: "category",
  price: "price",
  "price (ngn)": "price",
  status: "status",
  spec: "spec",
  description: "description",
  "image url": "image",
  image: "image",
  photo: "image",
  colours: "colours",
  colors: "colours",
  colour: "colours",
  color: "colours",
  sizes: "sizes",
  size: "sizes",
  stock: "stock",
  "weight (g)": "weight",
  weight: "weight",
  visible: "visible",
};

adminRouter.post(
  "/import",
  importUpload.single("file"),
  ah(async (req, res) => {
    const file = req.file;
    if (!file) throw new HttpError(400, 'Choose an Excel (.xlsx) or CSV file first (field "file")');
    const wb = new ExcelJS.Workbook();
    try {
      if (/\.csv$/i.test(file.originalname)) {
        const { Readable } = await import("node:stream");
        await wb.csv.read(Readable.from(file.buffer.toString("utf8").replace(/^\ufeff/, "")));
      } else {
        await wb.xlsx.load(file.buffer as unknown as ArrayBuffer);
      }
    } catch {
      throw new HttpError(400, "Could not read that file. Use the template: an .xlsx or .csv file.");
    }
    const ws = wb.worksheets.find((w) => w.name.toLowerCase() === "products") ?? wb.worksheets[0];
    if (!ws) throw new HttpError(400, "The file has no sheets");

    const cols = new Map<number, keyof ImportRow>();
    ws.getRow(1).eachCell((cell, col) => {
      const key = HEADERS[cellText(cell.value).toLowerCase()];
      if (key) cols.set(col, key);
    });
    if (![...cols.values()].includes("name")) throw new HttpError(400, 'The first row must have a "Name" column. Download the template to start.');

    const results = [];
    const max = Math.min(ws.rowCount, 2001);
    for (let r = 2; r <= max; r++) {
      const row: ImportRow = { row: r, name: "", category: "", price: "", status: "", spec: "", description: "", image: "", colours: "", sizes: "", stock: "", weight: "", visible: "" };
      let any = false;
      for (const [col, key] of cols) {
        const text = cellText(ws.getRow(r).getCell(col).value);
        if (text) any = true;
        if (key === "id") row.id = /^\d+$/.test(text) ? Number(text) : undefined;
        else (row[key] as string) = text;
      }
      if (any) results.push(await importRow(row));
    }
    res.json({
      created: results.filter((x) => x.result === "created").length,
      updated: results.filter((x) => x.result === "updated").length,
      errors: results.filter((x) => x.result === "error").length,
      results,
    });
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
