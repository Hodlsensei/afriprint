import { Router } from "express";
import { Prisma } from "@prisma/client";
import { ah, HttpError, parsePage } from "../lib/http";
import { prisma } from "../lib/prisma";

export const productsRouter = Router();

const withVariants = { variants: { orderBy: [{ color: "asc" }, { size: "asc" }] } } satisfies Prisma.ProductInclude;
type ProductFull = Prisma.ProductGetPayload<{ include: typeof withVariants }>;

export const productDto = (p: ProductFull) => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  category: p.category,
  spec: p.spec,
  description: p.description,
  price: p.price,
  customizationFee: p.customizationFee,
  image: p.image,
  printAreas: p.printAreas,
  /** AVAILABLE | COMING_SOON | OUT_OF_STOCK */
  status: p.status,
  variants: p.variants.map((v) => ({
    id: v.id,
    sku: v.sku,
    color: v.color,
    colorHex: v.colorHex,
    size: v.size,
    inStock: v.stock > 0,
  })),
});

productsRouter.get(
  "/",
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query, 50, 100);
    const category = typeof req.query.category === "string" ? req.query.category : undefined;
    const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;

    const where: Prisma.ProductWhereInput = {
      active: true,
      ...(category ? { category } : {}),
      ...(search ? { name: { contains: search, mode: "insensitive" } } : {}),
    };
    const [total, rows] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({ where, include: withVariants, orderBy: { id: "asc" }, skip, take: limit }),
    ]);
    res.json({ data: rows.map(productDto), pagination: { page, limit, total } });
  }),
);

productsRouter.get(
  "/categories",
  ah(async (_req, res) => {
    const groups = await prisma.product.groupBy({ by: ["category"], where: { active: true }, _count: { _all: true } });
    res.json({
      data: groups.map((g) => ({ name: g.category, count: g._count._all })).sort((a, b) => a.name.localeCompare(b.name)),
    });
  }),
);

productsRouter.get(
  "/:idOrSlug",
  ah(async (req, res) => {
    const ref = req.params.idOrSlug;
    const product = await prisma.product.findFirst({
      where: { active: true, ...(/^\d+$/.test(ref) ? { id: Number(ref) } : { slug: ref }) },
      include: withVariants,
    });
    if (!product) throw new HttpError(404, "Product not found");
    res.json({ data: productDto(product) });
  }),
);
