"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { X, ChevronRight, User } from "lucide-react";
import { CATEGORIES } from "@/constants/categories";
import { PRODUCTS } from "@/constants/products";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  
  const urlPrice = Number(searchParams.get("price") ?? 100);
  const [localPrice, setLocalPrice] = useState(urlPrice);

  useEffect(() => {
    setLocalPrice(urlPrice);
  }, [urlPrice]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localPrice !== urlPrice) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("price", String(localPrice));
        const targetPath = pathname.startsWith("/shop") ? pathname : "/shop";
        router.push(`${targetPath}?${params.toString()}`);
      }
    }, 400); // Debounce router pushes by 400ms
    return () => clearTimeout(timer);
  }, [localPrice, urlPrice, pathname, searchParams, router]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart-n-buy-user");
      if (stored) setUserName(JSON.parse(stored).name);
    } catch {}
  }, [isOpen]); // re-check whenever menu opens

  // Close menu on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "unset";
      setActiveCategoryId(null);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId);

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 z-[60] bg-black/60 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Drawer Container */}
      <div className="fixed inset-y-0 left-0 z-[70] flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform sm:max-w-[320px]">
        {/* Header - "Hi, Welcome" */}
        <Link
          href="/account"
          onClick={onClose}
          className="flex shrink-0 items-center gap-3 bg-[#232f3e] px-5 py-4 text-white hover:bg-[#1a2530] transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue text-lg font-bold">
            {userName ? userName.charAt(0).toUpperCase() : <User size={20} />}
          </div>
          <div>
            <p className="text-xs text-gray-400">{userName ? "Signed in as" : "Guest"}</p>
            <span className="text-base font-bold tracking-wide">
              {userName ? `Hi, ${userName.split(" ")[0]}` : "Hi, Welcome"}
            </span>
          </div>
          <button
            onClick={(e) => { e.preventDefault(); onClose(); }}
            className="ml-auto p-1 text-gray-300 hover:text-white"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </Link>

        {/* Sidebar Categories List */}
        <div className="flex-1 overflow-y-auto py-2">
          <ul className="flex flex-col">
            {CATEGORIES.map((category) => (
              <li
                key={category.id}
                className={`flex cursor-pointer items-center justify-between px-5 py-3.5 text-sm transition-colors ${
                  activeCategoryId === category.id
                    ? "bg-gray-100 font-semibold text-navy"
                    : "font-medium text-gray-700 hover:bg-gray-50 hover:text-blue"
                }`}
                onMouseEnter={() => setActiveCategoryId(category.id)}
              >
                <Link
                  href={`/shop?category=${category.id}`}
                  onClick={onClose}
                  className="flex-1"
                >
                  {category.label}
                </Link>
                <ChevronRight size={16} className="text-gray-400" />
              </li>
            ))}
            
            <li className="my-2 border-t border-gray-200"></li>
            
            <li className="px-5 py-3.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-blue">
              <Link href="/shop" onClick={onClose} className="block w-full">
                All Deals
              </Link>
            </li>
            
            <li className="my-2 border-t border-gray-200"></li>
            
            {/* Price Filter directly in Menu */}
            <li className="px-5 py-4">
              <h3 className="mb-2 font-display text-xs font-bold uppercase tracking-wide text-navy">
                Filter by Price
              </h3>
              <input
                type="range"
                className="w-full accent-blue"
                min={0}
                max={100}
                step={1}
                value={localPrice}
                onChange={(e) => setLocalPrice(Number(e.target.value))}
                aria-label="Maximum price"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>£0</span>
                <span className="rounded bg-cream px-2 py-1 font-semibold text-navy">
                  Up to £{localPrice}
                </span>
                <span>£100</span>
              </div>
              <button 
                onClick={onClose}
                className="mt-4 w-full rounded-lg bg-blue py-2 text-xs font-bold text-white transition-colors hover:bg-navy"
              >
                View Products
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Flyout Subcategory Panel (Desktop Only) */}
      {activeCategory && (
        <div
          className="fixed bottom-0 left-[320px] top-0 z-[65] hidden w-[900px] bg-white shadow-2xl lg:block overflow-y-auto"
          onMouseLeave={() => setActiveCategoryId(null)}
        >
          {/* Subcategory Header */}
          <div className="h-[72px] bg-gray-50 border-b border-gray-100 flex items-center px-10">
             <h2 className="text-xl font-bold text-navy uppercase tracking-wide">{activeCategory.label}</h2>
          </div>

          <div className="p-10">
            <div className="grid grid-cols-4 gap-x-8 gap-y-12">
              {activeCategory.subCategories.map((sub) => {
                // Get the actual products that belong to this subcategory
                const actualProducts = PRODUCTS.filter(p => p.subCategory === sub.id);
                // Show up to 8 products so the menu doesn't become too tall
                const displayProducts = actualProducts.slice(0, 8);

                return (
                  <div key={sub.id} className="flex flex-col">
                    {/* Bold Subheading */}
                    <Link
                      href={`/shop?category=${activeCategory.id}&sub=${sub.id}`}
                      onClick={onClose}
                      className="mb-4 font-bold text-navy hover:text-blue hover:underline"
                    >
                      {sub.label}
                    </Link>
                    {/* Nested Actual Products */}
                    <ul className="flex flex-col gap-2.5 text-sm">
                      {displayProducts.map((prod) => (
                        <li key={prod.id} className="truncate">
                          <Link
                            href={`/shop/${prod.slug}`}
                            onClick={onClose}
                            className="text-gray-600 hover:text-blue hover:underline"
                            title={prod.name}
                          >
                            {prod.name}
                          </Link>
                        </li>
                      ))}
                      {actualProducts.length > displayProducts.length && (
                        <li className="mt-2">
                          <Link
                            href={`/shop?category=${activeCategory.id}&sub=${sub.id}`}
                            onClick={onClose}
                            className="text-[11px] font-bold uppercase tracking-wider text-blue hover:underline"
                          >
                            View all {actualProducts.length} items &rarr;
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
