"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatGBP } from "@/constants/products";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-24 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-cream">
          <ShoppingBag size={40} className="text-gray-300" />
        </div>
        <h1 className="font-display text-2xl font-bold text-navy">Your cart is empty</h1>
        <p className="text-gray-500">Browse our products and add something you love!</p>
        <Link
          href="/shop"
          className="flex items-center gap-2 rounded-xl bg-blue px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy"
        >
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  const delivery = totalPrice >= 35 ? 0 : 4.99;
  const grandTotal = totalPrice + delivery;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-navy">
          Your Cart <span className="text-gray-400 font-normal text-lg">({totalItems} items)</span>
        </h1>
        <button
          onClick={clearCart}
          className="text-xs font-medium text-red-400 hover:text-red-600 hover:underline"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Items list */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-card"
            >
              <Link href={`/shop/${product.slug}`} className="shrink-0">
                <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-gray-50">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col gap-1">
                <Link href={`/shop/${product.slug}`}>
                  <h2 className="text-sm font-medium text-navy hover:text-blue transition-colors line-clamp-2">
                    {product.name}
                  </h2>
                </Link>
                <span className="text-xs text-teal uppercase tracking-wide">{product.brand}</span>
                <span className="font-display text-base font-bold text-navy mt-auto">
                  {formatGBP(product.price * quantity)}
                </span>
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-gray-300 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>

                <div className="flex items-center gap-2 rounded-lg border border-gray-200">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="p-1.5 text-navy hover:bg-gray-50 rounded-l-lg"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="min-w-[24px] text-center text-sm font-semibold text-navy">
                    {quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="p-1.5 text-navy hover:bg-gray-50 rounded-r-lg"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link
            href="/shop"
            className="flex w-max items-center gap-2 text-sm font-medium text-blue hover:underline"
          >
            <ArrowLeft size={14} />
            Continue Shopping
          </Link>
        </div>

        {/* Order summary */}
        <div className="h-max rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
          <h2 className="mb-4 font-display text-lg font-bold text-navy">Order Summary</h2>

          <div className="flex flex-col gap-3 border-b border-gray-100 pb-4 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal ({totalItems} items)</span>
              <span className="font-semibold text-navy">{formatGBP(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span className={`font-semibold ${delivery === 0 ? "text-green-500" : "text-navy"}`}>
                {delivery === 0 ? "FREE" : formatGBP(delivery)}
              </span>
            </div>
            {delivery > 0 && (
              <p className="rounded-lg bg-cream px-3 py-2 text-xs text-navy">
                Add {formatGBP(35 - totalPrice)} more for free delivery!
              </p>
            )}
          </div>

          <div className="mt-4 flex justify-between text-base font-bold text-navy">
            <span>Total</span>
            <span className="font-display text-xl">{formatGBP(grandTotal)}</span>
          </div>

          <button className="mt-5 w-full rounded-xl bg-blue py-3.5 text-sm font-bold text-white transition-colors hover:bg-navy active:scale-95">
            Proceed to Checkout
          </button>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
            <Truck size={13} />
            Free delivery on orders over £35
          </div>
        </div>
      </div>
    </div>
  );
}
