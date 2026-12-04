import ExcelJS from "exceljs";
import { Prisma } from "@prisma/client";

export const exportOrderInclude = { items: true } satisfies Prisma.OrderInclude;
export type ExportOrder = Prisma.OrderGetPayload<{ include: typeof exportOrderInclude }>;
export const exportProductInclude = { variants: { orderBy: [{ color: "asc" }, { size: "asc" }] } } satisfies Prisma.ProductInclude;
export type ExportProduct = Prisma.ProductGetPayload<{ include: typeof exportProductInclude }>;

const lagos = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
export const fmtDate = (d: Date | null | undefined) => (d ? lagos.format(d).replace(",", "") : "");

const label = (s: string) =>
  s
    .toLowerCase()
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

const productStatusLabel: Record<string, string> = {
  AVAILABLE: "Available",
  COMING_SOON: "Coming soon",
  OUT_OF_STOCK: "Out of stock",
};

type Col = { header: string; key: string; width: number; money?: boolean };

function sheet(wb: ExcelJS.Workbook, name: string, cols: Col[], rows: Record<string, unknown>[]) {
  const ws = wb.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1 }] });
  ws.columns = cols.map((c) => ({ header: c.header, key: c.key, width: c.width }));
  ws.addRows(rows);
  const head = ws.getRow(1);
  head.font = { bold: true, color: { argb: "FFFFFFFF" } };
  head.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F172A" } };
  head.alignment = { vertical: "middle" };
  head.height = 22;
  cols.forEach((c, i) => {
    if (c.money) ws.getColumn(i + 1).numFmt = "#,##0";
  });
  if (rows.length) ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length } };
  return ws;
}

const itemsSummary = (o: ExportOrder) =>
  o.items.map((i) => `${i.quantity} x ${i.name} (${i.color}, ${i.size})`).join("; ");

export function orderRows(orders: ExportOrder[]) {
  return orders.map((o) => ({
    order: o.orderNumber,
    date: fmtDate(o.createdAt),
    customer: o.name,
    email: o.email,
    phone: o.phone,
    address: [o.addressLine1, o.addressLine2].filter(Boolean).join(", "),
    city: o.city,
    state: o.state,
    items: itemsSummary(o),
    qty: o.items.reduce((n, i) => n + i.quantity, 0),
    subtotal: o.subtotal,
    shipping: o.shippingFee,
    discount: o.discount,
    total: o.total,
    payment: label(o.paymentStatus),
    status: label(o.status),
    eta: o.deliveryEta ?? "",
    waybill: o.trackingNumber ?? "",
    notes: o.notes ?? "",
  }));
}

const ORDER_COLS: Col[] = [
  { header: "Order", key: "order", width: 16 },
  { header: "Date (Lagos)", key: "date", width: 17 },
  { header: "Customer", key: "customer", width: 22 },
  { header: "Email", key: "email", width: 28 },
  { header: "Phone", key: "phone", width: 16 },
  { header: "Address", key: "address", width: 36 },
  { header: "City / Area", key: "city", width: 16 },
  { header: "State", key: "state", width: 14 },
  { header: "Items", key: "items", width: 48 },
  { header: "Qty", key: "qty", width: 6 },
  { header: "Subtotal (NGN)", key: "subtotal", width: 15, money: true },
  { header: "Delivery (NGN)", key: "shipping", width: 15, money: true },
  { header: "Discount (NGN)", key: "discount", width: 15, money: true },
  { header: "Total (NGN)", key: "total", width: 14, money: true },
  { header: "Payment", key: "payment", width: 12 },
  { header: "Order status", key: "status", width: 16 },
  { header: "Delivery time", key: "eta", width: 18 },
  { header: "GIG waybill", key: "waybill", width: 18 },
  { header: "Notes", key: "notes", width: 30 },
];

export function addOrdersSheet(wb: ExcelJS.Workbook, orders: ExportOrder[]) {
  sheet(wb, "Orders", ORDER_COLS, orderRows(orders));
}

/** One row per item bought: this is the print / packing list. */
export function addOrderItemsSheet(wb: ExcelJS.Workbook, orders: ExportOrder[]) {
  const rows = orders.flatMap((o) =>
    o.items.map((i) => ({
      order: o.orderNumber,
      date: fmtDate(o.createdAt),
      customer: o.name,
      product: i.name,
      color: i.color,
      size: i.size,
      sku: i.sku,
      qty: i.quantity,
      unit: i.unitPrice,
      line: i.unitPrice * i.quantity,
      design: i.designUrl ?? "",
      payment: label(o.paymentStatus),
      status: label(o.status),
    })),
  );
  sheet(
    wb,
    "Order items",
    [
      { header: "Order", key: "order", width: 16 },
      { header: "Date (Lagos)", key: "date", width: 17 },
      { header: "Customer", key: "customer", width: 22 },
      { header: "Product", key: "product", width: 30 },
      { header: "Colour", key: "color", width: 12 },
      { header: "Size", key: "size", width: 8 },
      { header: "SKU", key: "sku", width: 20 },
      { header: "Qty", key: "qty", width: 6 },
      { header: "Unit price (NGN)", key: "unit", width: 16, money: true },
      { header: "Line total (NGN)", key: "line", width: 16, money: true },
      { header: "Design file", key: "design", width: 40 },
      { header: "Payment", key: "payment", width: 12 },
      { header: "Order status", key: "status", width: 16 },
    ],
    rows,
  );
}

export function addCustomersSheet(wb: ExcelJS.Workbook, orders: ExportOrder[]) {
  const byEmail = new Map<string, { name: string; email: string; phone: string; state: string; city: string; orders: number; spent: number; last: Date }>();
  for (const o of orders) {
    const key = o.email.toLowerCase();
    const c = byEmail.get(key) ?? { name: o.name, email: o.email, phone: o.phone, state: o.state, city: o.city, orders: 0, spent: 0, last: o.createdAt };
    c.orders += 1;
    if (o.paymentStatus === "PAID" || o.paymentStatus === "INVOICED") c.spent += o.total;
    if (o.createdAt >= c.last) Object.assign(c, { last: o.createdAt, name: o.name, phone: o.phone, state: o.state, city: o.city });
    byEmail.set(key, c);
  }
  sheet(
    wb,
    "Customers",
    [
      { header: "Name", key: "name", width: 24 },
      { header: "Email", key: "email", width: 30 },
      { header: "Phone", key: "phone", width: 16 },
      { header: "City / Area", key: "city", width: 16 },
      { header: "State", key: "state", width: 14 },
      { header: "Orders", key: "orders", width: 9 },
      { header: "Total paid (NGN)", key: "spent", width: 17, money: true },
      { header: "Last order (Lagos)", key: "last", width: 18 },
    ],
    [...byEmail.values()]
      .sort((a, b) => b.last.getTime() - a.last.getTime())
      .map((c) => ({ ...c, last: fmtDate(c.last) })),
  );
}

export function addProductsSheet(wb: ExcelJS.Workbook, products: ExportProduct[]) {
  sheet(
    wb,
    "Products",
    [
      { header: "Product ID", key: "id", width: 11 },
      { header: "Name", key: "name", width: 32 },
      { header: "Category", key: "category", width: 20 },
      { header: "Price (NGN)", key: "price", width: 13, money: true },
      { header: "Status", key: "status", width: 14 },
      { header: "Visible", key: "visible", width: 9 },
      { header: "Spec", key: "spec", width: 28 },
      { header: "Description", key: "description", width: 40 },
      { header: "Image URL", key: "image", width: 50 },
      { header: "Colours", key: "colours", width: 30 },
      { header: "Sizes", key: "sizes", width: 20 },
      { header: "Total stock", key: "stock", width: 12 },
      { header: "Weight (g)", key: "weight", width: 11 },
    ],
    products.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      status: productStatusLabel[p.status],
      visible: p.active ? "Yes" : "No",
      spec: p.spec,
      description: p.description ?? "",
      image: p.image,
      colours: [...new Set(p.variants.map((v) => v.color))].join(", "),
      sizes: [...new Set(p.variants.map((v) => v.size))].join(", "),
      stock: p.variants.reduce((n, v) => n + v.stock, 0),
      weight: p.weightGrams,
    })),
  );
}

export function addInventorySheet(wb: ExcelJS.Workbook, products: ExportProduct[]) {
  sheet(
    wb,
    "Inventory",
    [
      { header: "Product", key: "product", width: 32 },
      { header: "Colour", key: "color", width: 12 },
      { header: "Size", key: "size", width: 10 },
      { header: "SKU", key: "sku", width: 22 },
      { header: "In stock", key: "stock", width: 10 },
    ],
    products.flatMap((p) => p.variants.map((v) => ({ product: p.name, color: v.color, size: v.size, sku: v.sku, stock: v.stock }))),
  );
}

/** The import template: same columns the importer reads, plus example rows and a how-to sheet. */
export function buildImportTemplate() {
  const wb = new ExcelJS.Workbook();
  const ws = sheet(
    wb,
    "Products",
    [
      { header: "Product ID", key: "id", width: 11 },
      { header: "Name", key: "name", width: 32 },
      { header: "Category", key: "category", width: 18 },
      { header: "Price", key: "price", width: 12 },
      { header: "Status", key: "status", width: 14 },
      { header: "Colours", key: "colours", width: 34 },
      { header: "Sizes", key: "sizes", width: 20 },
      { header: "Stock", key: "stock", width: 9 },
      { header: "Image URL", key: "image", width: 44 },
      { header: "Spec", key: "spec", width: 26 },
      { header: "Description", key: "description", width: 36 },
      { header: "Weight (g)", key: "weight", width: 11 },
      { header: "Visible", key: "visible", width: 9 },
    ],
    [
      { name: "Example Cap", category: "Apparel", price: 4800, status: "Available", colours: "Black, White, Navy", sizes: "One Size", stock: 50, image: "", spec: "Cotton twill", description: "", weight: 150, visible: "Yes" },
      { name: "Example Mug", category: "Drinkware", price: 4200, status: "Coming soon", colours: "White", sizes: "11oz", stock: 100, image: "", spec: "Ceramic", description: "", weight: 400, visible: "Yes" },
    ],
  );
  ws.getRow(2).font = { italic: true, color: { argb: "FF6B7280" } };
  ws.getRow(3).font = { italic: true, color: { argb: "FF6B7280" } };
  const help = wb.addWorksheet("How to use");
  help.getColumn(1).width = 110;
  [
    "HOW TO ADD OR CHANGE PRODUCTS WITH THIS FILE",
    "1. One row per product. Delete the two grey example rows, then add yours.",
    "2. Name, Category and Price are required for a new product. Everything else is optional.",
    "3. To CHANGE an existing product, keep its name exactly the same (or fill in its Product ID from the 'Products & prices' download). Only the columns you fill in are changed.",
    "4. Status: Available, Coming soon, or Out of stock. (Coming soon / Out of stock are shown on the site but cannot be bought.)",
    "5. Colours and Sizes: separate with commas, e.g. 'Black, White, Blue' and 'S, M, L, XL'. Every colour/size combination is created.",
    "6. Stock: how many of each colour/size you have. If you leave it blank, new colour/size combinations start at 100.",
    "7. Image URL: a link starting with https://. Easier: upload the photo in the admin panel (Edit product > Photo).",
    "8. Visible: No hides the product completely. Leave blank to keep it as is.",
    "9. Prices are in naira, numbers only (14500, not N14,500).",
  ].forEach((t, i) => {
    help.getCell(i + 1, 1).value = t;
    if (i === 0) help.getCell(1, 1).font = { bold: true, size: 13 };
    help.getCell(i + 1, 1).alignment = { wrapText: true };
  });
  return wb;
}

export async function everythingWorkbook(orders: ExportOrder[], products: ExportProduct[]) {
  const wb = new ExcelJS.Workbook();
  wb.creator = "AfrPrint admin";
  wb.created = new Date();
  addOrdersSheet(wb, orders);
  addOrderItemsSheet(wb, orders);
  addCustomersSheet(wb, orders);
  addProductsSheet(wb, products);
  addInventorySheet(wb, products);
  return wb;
}

/** CSV cells starting with = + - @ are prefixed so spreadsheets never run them as formulas. */
const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export function ordersCsv(orders: ExportOrder[]) {
  const rows = orderRows(orders);
  const lines = rows.map((r) => ORDER_COLS.map((c) => csvCell((r as Record<string, unknown>)[c.key])).join(","));
  // BOM so Excel opens the naira / accented characters correctly.
  return "﻿" + [ORDER_COLS.map((c) => csvCell(c.header)).join(","), ...lines].join("\r\n");
}
