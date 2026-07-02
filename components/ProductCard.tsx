"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Product, formatGBP } from "@/constants/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState, useEffect } from "react";

function StarRating({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          className={i < full ? "fill-blue text-blue" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, openCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const imagesToCycle = product.images && product.images.length > 0 ? product.images : [product.image];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovered && imagesToCycle.length > 1) {
      setCurrentImageIndex(1);
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % imagesToCycle.length);
      }, 800);
    } else {
      setCurrentImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, imagesToCycle.length]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    openCart();
  };

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(100 - (product.price / product.oldPrice) * 100)
      : null;

  const wishlisted = isWishlisted(product.id);

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {discount && (
        <span className="absolute left-2 top-2 z-30 rounded-md bg-red-500 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm pointer-events-none">
          {discount}% OFF
        </span>
      )}

      {/* Wishlist heart button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        className={`absolute right-2 top-2 z-20 rounded-full p-1.5 shadow transition-colors ${
          wishlisted ? "bg-red-50 text-red-500" : "bg-white text-gray-300 hover:text-red-400"
        }`}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart size={14} className={wishlisted ? "fill-red-500" : ""} />
      </button>

      {/* Clickable image → product detail */}
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-square w-full bg-white p-2 overflow-hidden">
          {imagesToCycle.map((imgSrc, idx) => (
            <Image
              key={idx}
              src={imgSrc}
              alt={`${product.name} - view ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 220px"
              style={{ zIndex: 0 }}
              className={`object-contain p-2 transition-opacity duration-500 ${
                idx === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-2.5">
        <span className="text-[10px] font-medium uppercase tracking-wide text-teal">
          {product.brand}
        </span>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[2rem] text-xs font-medium leading-snug text-navy hover:text-blue transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1">
          <StarRating rating={product.rating} />
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-baseline gap-1.5 pt-1">
          <span className="font-display text-sm font-bold text-navy">
            {formatGBP(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-[10px] text-gray-400 line-through">
              {formatGBP(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-navy py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-blue active:scale-95"
        >
          <ShoppingCart size={13} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
