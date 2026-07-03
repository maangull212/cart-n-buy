import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import prisma from "@/lib/prisma";
import { CATEGORIES } from "@/constants/categories";
import ProductCard from "@/components/ProductCard";
import CategoryBanners from "@/components/CategoryBanners";

const CATEGORY_IMAGES: Record<string, string> = {
  kitchen:
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&q=80",
  electricity:
    "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&q=80",
  "home-pets":
    "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=400&q=80",
  "mobile-accessories": "/banners/mobile.png",
  "beauty-tools": "/banners/beauty-tools.jpg",
  "fitness-wellness": "/banners/fitness-wellness.jpg",
  "car-accessories": "/banners/car.png",
  "jewellery-bags": "/banners/jewellery-bags.jpg",
};

// Force Next.js to not cache this page statically (make it dynamic)
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { isActive: true }
  });

  const bestSellers = [...products]
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 8);

  const dealsOfTheDay = products
    .filter((p) => p.oldPrice !== null && p.oldPrice > p.price)
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Dynamic Banners from All Deals */}
      <CategoryBanners isDefaultView={true} category={null} />

      {/* Category tiles */}
      <section className="mt-10">
        <h2 className="mb-4 font-display text-xl font-bold text-navy">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.id}`}
              className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-card transition-shadow hover:shadow-cardHover"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-cream">
                <Image
                  src={CATEGORY_IMAGES[category.id]}
                  alt={category.label}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-navy group-hover:text-blue">
                  {category.label}
                </h3>
                <p className="text-xs text-gray-500">
                  {category.subCategories.map((s) => s.label).join(" · ")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals of the day */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-navy">
            Deals of the Day
          </h2>
          <Link
            href="/shop"
            className="flex items-center gap-1 text-sm font-semibold text-blue hover:underline"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {dealsOfTheDay.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-navy">
            Best Sellers
          </h2>
          <Link
            href="/shop"
            className="flex items-center gap-1 text-sm font-semibold text-blue hover:underline"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      </section>
    </div>
  );
}
