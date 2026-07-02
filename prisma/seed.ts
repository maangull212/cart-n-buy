/**
 * Seed script — products.ts se database mein data migrate karta hai
 * Run: npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
 * Ya: npx tsx prisma/seed.ts
 */

import { PrismaClient } from "@prisma/client";
import { PRODUCTS } from "../constants/products";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding products...");

  console.log("🧹 Clearing existing products...");
  await prisma.product.deleteMany({});

  let created = 0;
  let skipped = 0;

  for (const p of PRODUCTS) {
    const existing = await prisma.product.findUnique({ where: { slug: p.slug } });
    if (existing) {
      skipped++;
      continue;
    }

    await prisma.product.create({
      data: {
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: p.price,
        oldPrice: p.oldPrice ?? null,
        category: p.category,
        subCategory: p.subCategory,
        image: p.image,
        images: p.images ?? [p.image],
        rating: p.rating,
        reviews: p.reviews,
        stock: p.stock,
        brand: p.brand,
        description: p.description,
        isActive: true,
      },
    });
    created++;
  }

  console.log(`✅ Done! ${created} products created, ${skipped} already existed.`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
