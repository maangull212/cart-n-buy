"use client";

import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, Lock, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { CATEGORIES } from "@/constants/categories";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus("loading");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {}
    setSubStatus("done");
    setEmail("");
  };
  return (
    <footer className="mt-12 border-t border-gray-100 bg-navy text-gray-400">
      {/* Trust badges */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 text-center sm:grid-cols-4">
          <div className="flex flex-col items-center gap-1.5">
            <Truck size={22} className="text-blue" />
            <span className="text-xs font-semibold text-white">Free UK Delivery</span>
            <span className="text-[11px] text-gray-400">on orders over £35</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <RotateCcw size={22} className="text-blue" />
            <span className="text-xs font-semibold text-white">30-Day Returns</span>
            <span className="text-[11px] text-gray-400">hassle-free</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Lock size={22} className="text-blue" />
            <span className="text-xs font-semibold text-white">Secure Checkout</span>
            <span className="text-[11px] text-gray-400">100% encrypted</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <ShieldCheck size={22} className="text-blue" />
            <span className="text-xs font-semibold text-white">Verified UK Seller</span>
            <span className="text-[11px] text-gray-400">trusted & reliable</span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-4">
        {/* Brand column */}
        <div className="col-span-2 sm:col-span-1">
          <div className="mb-3">
            <Logo className="text-white brightness-0 invert opacity-90" />
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Cart N Buy Ltd is a UK-based online retailer supplying quality
            kitchenware, electricals, beauty tools, fitness gear, car accessories
            and home &amp; pet essentials, shipped directly to your door.
          </p>
          <a
            href="tel:+447882762880"
            className="mt-3 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <Phone size={14} className="text-blue" />
            +44 7882762880
          </a>
        </div>

        {/* Shop categories - all 8 */}
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">Shop</h4>
          <ul className="flex flex-col gap-2 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/shop?category=${cat.id}`}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/shop" className="font-semibold text-blue hover:text-white transition-colors">
                All Deals →
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">Customer Service</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link href="/track-order" className="text-gray-400 transition-colors hover:text-white">Track Order</Link></li>
            <li><Link href="/policies/shipping" className="text-gray-400 transition-colors hover:text-white">Shipping Policy</Link></li>
            <li><Link href="/policies/refund" className="text-gray-400 transition-colors hover:text-white">Refund Policy</Link></li>
            <li><Link href="/policies/terms" className="text-gray-400 transition-colors hover:text-white">Terms of Service</Link></li>
            <li><Link href="/contact" className="text-gray-400 transition-colors hover:text-white">Contact Us</Link></li>
            <li><Link href="/faq" className="text-gray-400 transition-colors hover:text-white">FAQs</Link></li>
            <li><Link href="/help" className="text-gray-400 transition-colors hover:text-white">Help Centre</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="mb-4 text-sm font-bold text-white">Stay Updated</h4>
          <p className="mb-3 text-sm text-gray-400">
            Get exclusive offers and new arrivals straight to your inbox.
          </p>
          {subStatus === "done" ? (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
              ✅ Thanks! You&apos;re subscribed.
            </div>
          ) : (
            <form className="flex overflow-hidden rounded-lg border border-white/20" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-transparent px-3 py-2.5 text-xs text-white outline-none placeholder:text-gray-500"
              />
              <button
                type="submit"
                disabled={subStatus === "loading"}
                className="shrink-0 bg-blue px-4 text-xs font-bold text-white transition-colors hover:bg-blue/80 disabled:opacity-60"
              >
                {subStatus === "loading" ? "..." : "Join"}
              </button>
            </form>
          )}
          <p className="mt-2 text-[11px] text-gray-500">No spam, unsubscribe anytime.</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-4 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Cart N Buy Ltd. All rights reserved. Registered in England & Wales.</p>
          <div className="flex items-center gap-4">
            <Link href="/policies/terms" className="hover:text-gray-300 transition-colors">Terms</Link>
            <Link href="/policies/refund" className="hover:text-gray-300 transition-colors">Privacy</Link>
            <Link href="/policies/shipping" className="hover:text-gray-300 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
