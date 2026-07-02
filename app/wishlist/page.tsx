"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { formatGBP } from "@/constants/products";

export default function WishlistPage() {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-24 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-cream">
          <Heart size={40} className="text-gray-300" />
        </div>
        <h1 className="font-display text-2xl font-bold text-navy">Your wishlist is empty</h1>
        <p className="text-gray-500">Save items you love by clicking the heart icon on any product.</p>
        <Link
          href="/shop"
          className="rounded-xl bg-blue px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 font-display text-2xl font-bold text-navy">
        Wishlist <span className="text-gray-400 font-normal text-lg">({items.length} items)</span>
      </h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((product) => (
          <div
            key={product.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover"
          >
            <Link href={`/shop/${product.slug}`} className="block">
              <div className="relative aspect-square w-full bg-white p-2">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="220px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            <div className="flex flex-1 flex-col gap-1 p-2.5">
              <Link href={`/shop/${product.slug}`}>
                <h3 className="line-clamp-2 text-xs font-medium text-navy hover:text-blue transition-colors min-h-[2rem]">
                  {product.name}
                </h3>
              </Link>
              <span className="font-display text-sm font-bold text-navy mt-auto">
                {formatGBP(product.price)}
              </span>

              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => addToCart(product)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-blue active:scale-95"
                >
                  <ShoppingCart size={12} />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="rounded-lg border border-red-200 p-1.5 text-red-400 hover:bg-red-50 transition-colors"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
