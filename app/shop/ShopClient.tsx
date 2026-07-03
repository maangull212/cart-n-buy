"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { PackageSearch } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getCategoryLabel, getSubCategoryLabel } from "@/constants/categories";
import CategoryBanners from "@/components/CategoryBanners";

function ShopContent({ initialProducts }: { initialProducts: any[] }) {
  const searchParams = useSearchParams();

  const category = searchParams.get("category");
  const sub = searchParams.get("sub");
  const searchQuery = (searchParams.get("search") || searchParams.get("q") || "").toLowerCase().trim();
  const maxPrice = Number(searchParams.get("price") ?? 100);

  const isDefaultView = !category && !sub && !searchQuery;

  const filteredProducts = useMemo(() => {
    let result = initialProducts.filter((product: any) => {
      if (category && product.category !== category) return false;
      if (sub && product.subCategory !== sub) return false;
      if (product.price > maxPrice) return false;
      if (searchQuery) {
        const haystack =
          `${product.name} ${product.brand} ${product.description} ${product.category} ${product.subCategory}`.toLowerCase();
        if (!haystack.includes(searchQuery)) return false;
      }
      return true;
    });

    // In default view, only show a limited selection of products that are on sale
    if (isDefaultView) {
      result = result.filter(p => p.oldPrice).slice(0, 24);
    }

    return result;
  }, [category, sub, searchQuery, maxPrice, isDefaultView]);

  let heading = "All Deals";
  if (searchQuery) {
    heading = `Search Results for "${searchQuery}"`;
  } else if (sub) {
    heading = getSubCategoryLabel(sub) || heading;
  } else if (category) {
    heading = getCategoryLabel(category) || heading;
  } else if (maxPrice < 100) {
    heading = `Deals under £${maxPrice}`;
  }

  return (
    <div>
      <CategoryBanners category={category} isDefaultView={isDefaultView} />
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy">{heading}</h1>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-20 text-center">
          <PackageSearch size={48} className="mb-4 text-gray-300" />
          <h3 className="mb-2 font-display text-lg font-bold text-navy">No products found</h3>
          <p className="max-w-sm text-sm text-gray-500">
            We couldn't find any products matching your current filters. Try adjusting your search or clearing the filters.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ShopClient({ initialProducts }: { initialProducts: any[] }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Suspense
        fallback={
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue"></div>
          </div>
        }
      >
        <ShopContent initialProducts={initialProducts} />
      </Suspense>
    </div>
  );
}
