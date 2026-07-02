"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart, ArrowLeft, Truck, RotateCcw, Shield, CheckCircle } from "lucide-react";
import { Product, formatGBP } from "@/constants/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState, useEffect } from "react";

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.round(rating) ? "fill-blue text-blue" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

export default function ProductClient({
  product,
  details,
  related,
}: {
  product: Product;
  details: { uses: string[]; howItWorks: string };
  related: Product[];
}) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);

  const imagesList = product.images && product.images.length > 0 ? product.images : [product.image];

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(100 - (product.price / product.oldPrice) * 100)
      : null;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-gray-400">
        <Link href="/shop" className="flex items-center gap-1 hover:text-blue">
          <ArrowLeft size={14} /> Back to Shop
        </Link>
        <span>/</span>
        <span className="capitalize text-gray-500">{product.category.replace("-", " & ")}</span>
        <span>/</span>
        <span className="font-medium text-navy">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-6">
            {discount && (
              <span className="absolute left-4 top-4 z-10 rounded-lg bg-blue px-3 py-1 text-sm font-bold text-white">
                -{discount}% OFF
              </span>
            )}
            <Image
              src={selectedImage}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-4 transition-opacity duration-300"
            />
          </div>
          
          {/* Thumbnails */}
          {imagesList.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition-all ${
                    selectedImage === img ? "border-blue opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    className="object-contain p-1.5"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal">
            {product.brand}
          </span>

          <h1 className="font-display text-2xl font-bold leading-snug text-navy md:text-3xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} />
            <span className="text-sm font-semibold text-navy">{product.rating.toFixed(1)}</span>
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-navy">
              {formatGBP(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatGBP(product.oldPrice)}</span>
                <span className="rounded-md bg-blue/10 px-2 py-1 text-sm font-bold text-blue">
                  Save {formatGBP(product.oldPrice - product.price)}
                </span>
              </>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 text-sm">
            {product.stock > 0 ? (
              <>
                <CheckCircle size={16} className="text-green-500" />
                <span className="font-medium text-green-600">
                  In Stock {product.stock < 10 && `— Only ${product.stock} left!`}
                </span>
              </>
            ) : (
              <span className="font-medium text-red-500">Out of Stock</span>
            )}
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3">
            <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-lg font-bold text-navy hover:bg-gray-50"
              >
                −
              </button>
              <span className="min-w-[40px] text-center text-sm font-semibold text-navy">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-3 py-2 text-lg font-bold text-navy hover:bg-gray-50"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all active:scale-95 ${
                added
                  ? "bg-green-500 text-white"
                  : product.stock === 0
                  ? "cursor-not-allowed bg-gray-200 text-gray-400"
                  : "bg-navy text-white hover:bg-blue"
              }`}
            >
              <ShoppingCart size={18} />
              {added ? "Added to Cart!" : "Add to Cart"}
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              className={`rounded-xl border p-3 transition-colors ${
                wishlisted
                  ? "border-red-200 bg-red-50 text-red-500"
                  : "border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400"
              }`}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={20} className={wishlisted ? "fill-red-500" : ""} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-2 grid grid-cols-3 gap-3 rounded-xl border border-gray-100 bg-cream p-4">
            <div className="flex flex-col items-center gap-1 text-center text-xs text-gray-600">
              <Truck size={20} className="text-blue" />
              <span className="font-semibold">Free Delivery</span>
              <span>on orders over £35</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-center text-xs text-gray-600">
              <RotateCcw size={20} className="text-blue" />
              <span className="font-semibold">30-Day Returns</span>
              <span>hassle free</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-center text-xs text-gray-600">
              <Shield size={20} className="text-blue" />
              <span className="font-semibold">Secure Payment</span>
              <span>100% safe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description / Uses / How it works tabs */}
      <div className="mt-12 rounded-2xl border border-gray-100 bg-white p-8">
        <h2 className="mb-6 font-display text-xl font-bold text-navy">Product Details</h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Description */}
          <div>
            <h3 className="mb-3 font-semibold text-navy">Description</h3>
            <p className="text-sm leading-relaxed text-gray-600">{product.description}</p>
          </div>

          {/* Uses */}
          <div>
            <h3 className="mb-3 font-semibold text-navy">Uses</h3>
            <ul className="flex flex-col gap-2">
              {details.uses.map((use, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={14} className="mt-0.5 shrink-0 text-blue" />
                  {use}
                </li>
              ))}
            </ul>
          </div>

          {/* How it works */}
          <div>
            <h3 className="mb-3 font-semibold text-navy">How It Works</h3>
            <p className="text-sm leading-relaxed text-gray-600">{details.howItWorks}</p>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <ProductReviews productId={product.id} />

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-6 font-display text-xl font-bold text-navy">You May Also Like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {related.map((p) => {
              const relWishlisted = isWishlisted(p.id);
              return (
                <Link
                  key={p.id}
                  href={`/shop/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover"
                >
                  <div className="relative aspect-square w-full bg-white p-2">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="220px"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-1 p-2.5">
                    <h3 className="line-clamp-2 text-xs font-medium text-navy">{p.name}</h3>
                    <span className="font-display text-sm font-bold text-navy">{formatGBP(p.price)}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Reviews Component ────────────────────────────────────────────────────────

const UK_NAMES = [
  "Oliver Smith", "Amelia Jones", "George Taylor", "Isla Brown", "Harry Williams",
  "Ava Wilson", "Noah Davies", "Emily Evans", "Jack Thomas", "Isabella Johnson",
  "Leo Roberts", "Mia Robinson", "Arthur Thompson", "Sophia Wright", "Thomas Walker",
  "Grace Green", "Oscar Wood", "Lily Jackson", "Charlie Clarke", "Freya Harris"
];

const UK_LOCATIONS = [
  "London, UK", "Manchester, UK", "Birmingham, UK", "Leeds, UK", "Glasgow, UK",
  "Liverpool, UK", "Newcastle, UK", "Bristol, UK", "Sheffield, UK", "Edinburgh, UK"
];

const REVIEW_TEXTS = [
  "Absolutely brilliant! Fast delivery and works exactly as described. Very happy with the quality.",
  "Good quality product, arrived in 3 days. Recommend it!",
  "Excellent value for money. Very sturdy and premium feel.",
  "Superb service. Free delivery was really quick. Will buy again from Cart N Buy.",
  "Does the job perfectly. Nice packaging too.",
  "Very pleased with this purchase. High quality and durable.",
  "Decent product, price is reasonable. Arrived on time.",
  "Exactly what I was looking for. Excellent customer service as well."
];

function seedRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function ProductReviews({ productId }: { productId: number }) {
  const [reviews, setReviews] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Generate random reviews on mount
  useEffect(() => {
    // Generate between 4 and 6 reviews
    const numReviews = Math.floor(seedRandom(productId) * 3) + 4; // 4, 5, or 6
    const generated: any[] = [];

    for (let i = 0; i < numReviews; i++) {
      const nameIdx = Math.floor(seedRandom(productId + i) * UK_NAMES.length);
      const locIdx = Math.floor(seedRandom(productId + i + 10) * UK_LOCATIONS.length);
      const textIdx = Math.floor(seedRandom(productId + i + 20) * REVIEW_TEXTS.length);
      const revRating = Math.floor(seedRandom(productId + i + 30) * 2) + 4; // 4 or 5 stars
      
      // Random date in the last 30 days
      const daysAgo = Math.floor(seedRandom(productId + i + 40) * 30);
      const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toLocaleDateString("en-GB");

      generated.push({
        id: `rev-${i}`,
        name: UK_NAMES[nameIdx],
        location: UK_LOCATIONS[locIdx],
        text: REVIEW_TEXTS[textIdx],
        rating: revRating,
        date,
        verified: false
      });
    }

    setReviews(generated);
  }, [productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newReview = {
      id: `rev-user-${Date.now()}`,
      name,
      location: "Verified Buyer",
      text: comment,
      rating,
      date: new Date().toLocaleDateString("en-GB"),
      verified: true
    };

    setReviews([newReview, ...reviews]);
    setName("");
    setComment("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="mt-12 rounded-2xl border border-gray-100 bg-white p-8">
      <h2 className="mb-6 font-display text-xl font-bold text-navy">Customer Reviews</h2>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Reviews List */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {reviews.length === 0 ? (
            <p className="text-sm text-gray-500">No reviews yet. Be the first to write one!</p>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="font-semibold text-navy text-sm">{rev.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs text-gray-400">{rev.location}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-400">{rev.date}</span>
                    </div>
                  </div>
                  
                  {rev.verified && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100 shadow-sm">
                      <svg className="h-3 w-3 shrink-0 rounded-full overflow-hidden" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="100" height="100" fill="#00247D"/>
                        <path d="M0 0 L100 100 M100 0 L0 100" stroke="#FFFFFF" stroke-width="20"/>
                        <path d="M0 0 L100 100 M100 0 L0 100" stroke="#CF142B" stroke-width="12"/>
                        <path d="M50 0 L50 100 M0 50 L100 50" stroke="#FFFFFF" stroke-width="30"/>
                        <path d="M50 0 L50 100 M0 50 L100 50" stroke="#CF142B" stroke-width="18"/>
                      </svg>
                      Verified UK Purchase
                    </span>
                  )}
                </div>

                <div className="mb-2">
                  <StarRating rating={rev.rating} size={14} />
                </div>

                <p className="text-sm leading-relaxed text-gray-600">{rev.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Write a Review Form */}
        <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-6">
          <h3 className="mb-4 font-semibold text-navy text-sm">Leave a Review</h3>
          
          {submitted ? (
            <div className="rounded-lg bg-green-50 p-4 text-center border border-green-200">
              <p className="text-sm font-semibold text-green-800">Thank you!</p>
              <p className="text-xs text-green-600 mt-1">Your review has been submitted successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">Your Rating</label>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => {
                    const val = idx + 1;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setRating(val)}
                        className="text-gray-300 hover:scale-110 transition-transform"
                      >
                        <Star
                          size={20}
                          className={val <= rating ? "fill-blue text-blue" : "fill-gray-100 text-gray-200"}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="rev-name" className="block text-xs font-semibold text-navy mb-1.5">Your Name</label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Smith"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-blue placeholder:text-gray-400"
                />
              </div>

              <div>
                <label htmlFor="rev-comment" className="block text-xs font-semibold text-navy mb-1.5">Comments</label>
                <textarea
                  id="rev-comment"
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about your experience..."
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-blue placeholder:text-gray-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-navy py-2 text-xs font-bold text-white transition-colors hover:bg-blue"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
