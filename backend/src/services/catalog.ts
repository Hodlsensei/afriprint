import { Prisma, ProductStatus } from "@prisma/client";
import { z } from "zod";
import { HttpError, slugify } from "../lib/http";
import { prisma } from "../lib/prisma";

type Tx = Prisma.TransactionClient;

export const COLOR_HEX: Record<string, string> = {
  white: "#f9fafb",
  black: "#111827",
  blue: "#2563eb",
  grey: "#9ca3af",
  gray: "#9ca3af",
  navy: "#1e3a8a",
  red: "#dc2626",
  green: "#16a34a",
  yellow: "#facc15",
  orange: "#f97316",
  pink: "#ec4899",
  purple: "#7c3aed",
  brown: "#78350f",
  wine: "#7f1d1d",
  maroon: "#7f1d1d",
  beige: "#d6c3a3",
  cream: "#f5f0e1",
};

export const hexFor = (color: string) => COLOR_HEX[color.trim().toLowerCase()] ?? null;

const alnum = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** e.g. P01-BLACK-XL. The admin never has to type SKUs. */
export const makeSku = (productId: number, color: string, size: string) =>
  `P${String(productId).padStart(2, "0")}-${alnum(color).slice(0, 8) || "DEF"}-${alnum(size).slice(0, 6) || "OS"}`;

export const variantInput = z.object({
  color: z.string().trim().min(1).max(60).default("Default"),
  colorHex: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .nullish(),
  size: z.string().trim().min(1).max(60).default("One Size"),
  stock: z.number().int().min(0).max(1_000_000).default(0),
});
export type VariantInput = z.infer<typeof variantInput>;

/**
 * Makes the product's variants match `variants` exactly (matched by colour + size):
 * new combinations are created, existing ones get the new stock, missing ones are removed.
 */
export async function syncVariants(tx: Tx, productId: number, variants: VariantInput[]) {
  const wanted = new Map<string, VariantInput>();
  for (const v of variants) wanted.set(`${v.color.toLowerCase()}|${v.size.toLowerCase()}`, v);

  const existing = await tx.productVariant.findMany({ where: { productId } });
  const keep = new Set<string>();
  for (const e of existing) {
    const key = `${e.color.toLowerCase()}|${e.size.toLowerCase()}`;
    const w = wanted.get(key);
    if (w) {
      keep.add(key);
      await tx.productVariant.update({
        where: { id: e.id },
        data: { stock: w.stock, color: w.color, size: w.size, colorHex: w.colorHex ?? e.colorHex ?? hexFor(w.color) },
      });
    }
  }
  const removeIds = existing.filter((e) => !keep.has(`${e.color.toLowerCase()}|${e.size.toLowerCase()}`)).map((e) => e.id);
  if (removeIds.length) await tx.productVariant.deleteMany({ where: { id: { in: removeIds } } });

  for (const [key, w] of wanted) {
    if (keep.has(key)) continue;
    let sku = makeSku(productId, w.color, w.size);
    if (await tx.productVariant.findUnique({ where: { sku } })) sku = `${sku}-${Date.now().toString(36)}`;
    await tx.productVariant.create({
      data: { productId, sku, color: w.color, size: w.size, stock: w.stock, colorHex: w.colorHex ?? hexFor(w.color) },
    });
  }
}

export const imageField = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\//i.test(v), "Image must be an http(s) link, or empty");

export const productFields = z.object({
  name: z.string().trim().min(2).max(150),
  category: z.string().trim().min(2).max(80),
  spec: z.string().trim().max(200).default(""),
  description: z.string().trim().max(5000).nullish(),
  price: z.number().int().min(0).max(100_000_000),
  customizationFee: z.number().int().min(0).max(10_000_000).optional(),
  image: imageField.default(""),
  printAreas: z.array(z.string().trim().min(1).max(40)).max(10).optional(),
  active: z.boolean().optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  weightGrams: z.number().int().min(1).max(100_000).optional(),
});

export async function uniqueSlug(name: string) {
  const base = slugify(name) || "product";
  let slug = base;
  for (let i = 2; await prisma.product.findUnique({ where: { slug } }); i++) slug = `${base}-${i}`;
  return slug;
}

export async function createProduct(data: z.infer<typeof productFields>, variants: VariantInput[]) {
  const slug = await uniqueSlug(data.name);
  return prisma.$transaction(async (tx) => {
    const p = await tx.product.create({ data: { ...data, description: data.description ?? null, slug } });
    await syncVariants(tx, p.id, variants.length ? variants : [{ color: "Default", size: "One Size", stock: 100 }]);
    return tx.product.findUniqueOrThrow({ where: { id: p.id }, include: { variants: true } });
  });
}

/* ------------------------------ bulk import ------------------------------ */

export const parseStatus = (raw: string): ProductStatus => {
  const v = raw.trim().toLowerCase().replace(/[\s_-]+/g, " ");
  if (!v || ["available", "live", "in stock", "on sale", "active"].includes(v)) return ProductStatus.AVAILABLE;
  if (["coming soon", "soon"].includes(v)) return ProductStatus.COMING_SOON;
  if (["out of stock", "sold out", "unavailable"].includes(v)) return ProductStatus.OUT_OF_STOCK;
  throw new Error(`Status "${raw}" is not valid. Use: Available, Coming soon or Out of stock`);
};

/** "₦14,500", "N14500" and "14500" are fine. Anything else (like "abc" or empty) is an error, never 0. */
export const parsePrice = (raw: string): number => {
  const cleaned = raw.trim().replace(/^(ngn|n|₦)\s*/i, "").replace(/[,\s]/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) throw new Error(`Price "${raw}" is not a number. Use digits only, e.g. 14500`);
  return Math.round(Number(cleaned));
};

export const splitList = (raw: string) =>
  raw
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

export interface ImportRow {
  row: number;
  id?: number;
  name: string;
  category: string;
  price: string;
  status: string;
  spec: string;
  description: string;
  image: string;
  colours: string;
  sizes: string;
  stock: string;
  weight: string;
  visible: string;
}

export interface ImportResult {
  row: number;
  name: string;
  result: "created" | "updated" | "error";
  message?: string;
}

const DEFAULT_NEW_STOCK = 100;

export async function importRow(r: ImportRow): Promise<ImportResult> {
  const base = { row: r.row, name: r.name };
  try {
    if (!r.name) throw new Error("Name is empty");
    const price = r.price ? parsePrice(r.price) : undefined;
    const existing = r.id
      ? await prisma.product.findUnique({ where: { id: r.id } })
      : await prisma.product.findFirst({ where: { name: { equals: r.name, mode: "insensitive" } } });
    if (r.id && !existing) throw new Error(`No product with ID ${r.id}`);
    if (!existing && !r.category) throw new Error("Category is empty (needed for new products)");
    if (!existing && price === undefined) throw new Error("Price is missing (needed for new products)");

    const status = r.status ? parseStatus(r.status) : undefined;
    const visible = r.visible ? !/^(no|n|false|0|hidden)$/i.test(r.visible.trim()) : undefined;
    const weight = r.weight ? Math.round(Number(r.weight)) : undefined;
    if (weight !== undefined && !(weight > 0)) throw new Error(`Weight "${r.weight}" is not a number`);
    if (r.image && !/^https?:\/\//i.test(r.image)) throw new Error("Image URL must start with http:// or https://");

    const colours = splitList(r.colours);
    const sizes = splitList(r.sizes);
    const stockNum = r.stock === "" ? undefined : Number(r.stock);
    if (stockNum !== undefined && !(Number.isInteger(stockNum) && stockNum >= 0)) throw new Error(`Stock "${r.stock}" must be a whole number`);

    await prisma.$transaction(async (tx) => {
      let productId: number;
      if (existing) {
        productId = existing.id;
        await tx.product.update({
          where: { id: existing.id },
          data: {
            // Matched by name: keep the stored name as is. Only a Product ID match may rename.
            ...(r.id ? { name: r.name } : {}),
            ...(r.category ? { category: r.category } : {}),
            ...(price !== undefined ? { price } : {}),
            ...(r.spec ? { spec: r.spec } : {}),
            ...(r.description ? { description: r.description } : {}),
            ...(r.image ? { image: r.image } : {}),
            ...(status ? { status } : {}),
            ...(visible !== undefined ? { active: visible } : {}),
            ...(weight !== undefined ? { weightGrams: weight } : {}),
          },
        });
      } else {
        const created = await tx.product.create({
          data: {
            slug: await uniqueSlug(r.name),
            name: r.name,
            category: r.category,
            price: price as number,
            spec: r.spec,
            description: r.description || null,
            image: r.image,
            status: status ?? ProductStatus.AVAILABLE,
            active: visible ?? true,
            weightGrams: weight ?? 500,
            printAreas: /shirt|hoodie|sweat|polo/i.test(r.name) ? ["front", "back"] : ["front"],
          },
        });
        productId = created.id;
      }

      if (colours.length || sizes.length) {
        const cs = colours.length ? colours : ["Default"];
        const ss = sizes.length ? sizes : ["One Size"];
        for (const color of cs) {
          for (const size of ss) {
            const found = await tx.productVariant.findFirst({
              where: { productId, color: { equals: color, mode: "insensitive" }, size: { equals: size, mode: "insensitive" } },
            });
            if (found) {
              if (stockNum !== undefined) await tx.productVariant.update({ where: { id: found.id }, data: { stock: stockNum } });
            } else {
              let sku = makeSku(productId, color, size);
              if (await tx.productVariant.findUnique({ where: { sku } })) sku = `${sku}-${Date.now().toString(36)}`;
              await tx.productVariant.create({
                data: { productId, sku, color, size, colorHex: hexFor(color), stock: stockNum ?? DEFAULT_NEW_STOCK },
              });
            }
          }
        }
      } else if (!existing) {
        await tx.productVariant.create({
          data: { productId, sku: makeSku(productId, "Default", "One Size"), stock: stockNum ?? DEFAULT_NEW_STOCK },
        });
      }
    });
    return { ...base, result: existing ? "updated" : "created" };
  } catch (err) {
    return { ...base, result: "error", message: err instanceof HttpError || err instanceof Error ? err.message : "Unknown error" };
  }
}
