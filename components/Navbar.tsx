"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  User,
  Heart,
  MapPin,
  Menu,
  Truck,
} from "lucide-react";
import Logo from "@/components/Logo";
import MegaMenu from "@/components/MegaMenu";
import SearchBar from "@/components/SearchBar";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Scrolling Text Banner */}
      <div className="flex w-full overflow-hidden bg-navy px-4 py-2 text-white">
        <div className="animate-marquee flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest sm:text-xs">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-center gap-8">
              <span>Click. Cart. Commute.</span>
              <span className="h-1.5 w-1.5 rounded-full bg-blue"></span>
            </span>
          ))}
        </div>
      </div>

      {/* Top trust strip */}
      <div className="hidden bg-navy text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs">
          <span className="flex items-center gap-1.5 font-medium">
            <Truck size={13} className="text-blue" />
            Free UK delivery on orders over £35
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              Deliver to United Kingdom
            </span>
            <Link href="/track-order" className="hover:text-blue transition-colors">
              Track Order
            </Link>
            <Link href="/help" className="hover:text-blue transition-colors">
              Help Centre
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav row */}
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <button
          className="flex flex-col items-center text-navy hover:text-blue shrink-0 transition-colors"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Toggle menu"
        >
          <Menu size={20} />
          <span className="text-[11px] font-semibold mt-0.5">Menu</span>
        </button>

        <Link href="/" className="flex items-center shrink-0">
          <Logo />
        </Link>

        {/* Desktop search bar with autocomplete */}
        <SearchBar className="hidden flex-1 md:block" />

        {/* Right icon cluster */}
        <div className="ml-auto flex items-center gap-5 md:ml-0">
          <Link
            href="/account"
            className="hidden flex-col items-center text-navy hover:text-blue sm:flex transition-colors"
          >
            <User size={20} />
            <span className="text-[11px]">Account</span>
          </Link>
          <Link
            href="/wishlist"
            className="hidden flex-col items-center text-navy hover:text-blue sm:flex transition-colors"
          >
            <Heart size={20} />
            <span className="text-[11px]">Wishlist</span>
          </Link>
          <button
            onClick={openCart}
            className="relative flex flex-col items-center text-navy hover:text-blue transition-colors"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue text-[10px] font-bold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
            <span className="text-[11px] mt-0.5">Cart</span>
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="px-4 pb-3 md:hidden">
        <SearchBar compact placeholder="Search Cart N Buy..." />
      </div>

      {/* Mega Menu Drawer */}
      <MegaMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
