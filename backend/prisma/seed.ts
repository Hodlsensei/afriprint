import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient, ProductStatus } from "@prisma/client";
import products from "./seed-products.json";

const prisma = new PrismaClient();

/**
 * `npm run db:seed`   creates anything that is missing and NEVER touches existing products,
 *                     so prices, photos and stock you changed in the admin panel are safe.
 * `npm run db:launch` (SEED_FORCE=1) also resets every product in seed-products.json to the launch
 *                     catalogue: prices, status, colours. Run it once when going live.
 */
const FORCE = process.env.SEED_FORCE === "1";

const SIZES = ["S", "M", "L", "XL", "XXL"];
// White, black, blue and grey as asked, plus navy, red and green.
const COLORS: { name: string; hex: string }[] = [
  { name: "White", hex: "#f9fafb" },
  { name: "Black", hex: "#111827" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Grey", hex: "#9ca3af" },
  { name: "Navy", hex: "#1e3a8a" },
  { name: "Red", hex: "#dc2626" },
  { name: "Green", hex: "#16a34a" },
];
const STOCK = 100; // starting stock per colour/size: change it in the admin panel

const alnum = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
const sku = (id: number, color: string, size: string) => `P${String(id).padStart(2, "0")}-${alnum(color).slice(0, 8)}-${alnum(size).slice(0, 6)}`;

type Seed = { id: number; name: string };
const isTop = (p: Seed) => /t-shirt|hoodie|sweatshirt|polo/i.test(p.name);

function variantsFor(p: Seed) {
  if (/t-shirt|hoodie|sweatshirt/i.test(p.name)) {
    return COLORS.flatMap((c) => SIZES.map((size) => ({ sku: sku(p.id, c.name, size), color: c.name, colorHex: c.hex, size, stock: STOCK })));
  }
  if (/polo/i.test(p.name)) {
    return COLORS.slice(0, 5).flatMap((c) =>
      ["S", "M", "L", "XL"].map((size) => ({ sku: sku(p.id, c.name, size), color: c.name, colorHex: c.hex, size, stock: STOCK })),
    );
  }
  if (/\b(cap|hat)\b/i.test(p.name)) {
    return COLORS.slice(0, 5).map((c) => ({ sku: sku(p.id, c.name, "One Size"), color: c.name, colorHex: c.hex, size: "One Size", stock: STOCK }));
  }
  if (/\bmug\b/i.test(p.name)) return [{ sku: `P${String(p.id).padStart(2, "0")}-WHT-11OZ`, color: "White", colorHex: "#f9fafb", size: "11oz", stock: STOCK }];
  return [{ sku: `P${String(p.id).padStart(2, "0")}-DEF`, color: "Default", colorHex: null, size: "One Size", stock: STOCK }];
}

async function main() {
  let created = 0;
  let reset = 0;
  for (const p of products) {
    const data = {
      name: p.name,
      category: p.category,
      spec: p.spec,
      price: p.price,
      image: p.image,
      status: p.status as ProductStatus,
      weightGrams: p.weightGrams,
    };
    const existing = await prisma.product.findUnique({ where: { id: p.id } });
    if (!existing) {
      await prisma.product.create({
        data: { id: p.id, slug: p.slug, ...data, printAreas: isTop(p) ? ["front", "back"] : ["front"] },
      });
      created++;
    } else if (FORCE) {
      await prisma.product.update({ where: { id: p.id }, data });
      reset++;
    }
    if (!existing || FORCE) {
      // Add any missing colour/size. Existing variants keep their stock.
      for (const v of variantsFor(p)) {
        const found = await prisma.productVariant.findFirst({
          where: { productId: p.id, color: { equals: v.color, mode: "insensitive" }, size: { equals: v.size, mode: "insensitive" } },
        });
        if (!found) await prisma.productVariant.create({ data: { productId: p.id, ...v } });
        else if (!found.colorHex && v.colorHex) await prisma.productVariant.update({ where: { id: found.id }, data: { colorHex: v.colorHex } });
      }
    }
  }
  // Products were inserted with explicit ids, so move the sequence past them.
  await prisma.$executeRawUnsafe(
    `SELECT setval(pg_get_serial_sequence('"Product"', 'id'), (SELECT COALESCE(MAX(id), 1) FROM "Product"))`,
  );
  console.log(`Products: ${created} created, ${reset} reset to launch catalogue, ${products.length - created - reset} left untouched`);

  await prisma.promoCode.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: { code: "WELCOME10", percentOff: 10 },
  });

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 10) {
    console.warn("Skipped admin user: set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 10 characters in .env");
  } else {
    await prisma.user.upsert({
      where: { email },
      update: { role: "ADMIN" },
      create: { email, name: "AfrPrint Admin", role: "ADMIN", passwordHash: await bcrypt.hash(password, 12) },
    });
    console.log(`Admin user ready: ${email}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
