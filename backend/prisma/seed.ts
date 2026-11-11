import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import products from "./seed-products.json";

const prisma = new PrismaClient();

const SIZES = ["S", "M", "L", "XL"];

function variantsFor(p: { id: number; name: string }) {
  const prefix = `P${String(p.id).padStart(2, "0")}`;
  const stock = 100;
  const wearable = /t-shirt|hoodie|polo/i.test(p.name);
  if (wearable) {
    return ["Black", "White", "Navy"].flatMap((color) =>
      SIZES.map((size) => ({ sku: `${prefix}-${color.slice(0, 3).toUpperCase()}-${size}`, color, size, stock })),
    );
  }
  if (/\b(cap|hat)\b/i.test(p.name)) {
    return ["Black", "White", "Navy"].map((color) => ({
      sku: `${prefix}-${color.slice(0, 3).toUpperCase()}`,
      color,
      size: "One Size",
      stock,
    }));
  }
  if (/\bmug\b/i.test(p.name)) return [{ sku: `${prefix}-WHT-11OZ`, color: "White", size: "11oz", stock }];
  return [{ sku: `${prefix}-DEF`, color: "Default", size: "One Size", stock }];
}

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: { name: p.name, category: p.category, spec: p.spec, price: p.price, image: p.image },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category,
        spec: p.spec,
        price: p.price,
        image: p.image,
        printAreas: /t-shirt|hoodie|polo/i.test(p.name) ? ["front", "back"] : ["front"],
        variants: { create: variantsFor(p) },
      },
    });
  }
  // Products were inserted with explicit ids, so move the sequence past them.
  await prisma.$executeRawUnsafe(
    `SELECT setval(pg_get_serial_sequence('"Product"', 'id'), (SELECT COALESCE(MAX(id), 1) FROM "Product"))`,
  );
  console.log(`Seeded ${products.length} products`);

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
