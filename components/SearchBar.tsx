"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X, TrendingUp } from "lucide-react";
import { PRODUCTS } from "@/constants/products";
import { CATEGORIES } from "@/constants/categories";

const POPULAR_SEARCHES = [
  "Silicone Spatula",
  "Smart LED Bulb",
  "Pet Grooming Kit",
  "Phone Case",
  "Yoga Mat",
  "LED Strip Lights",
];

interface Suggestion {
  type: "product" | "category" | "subcategory";
  label: string;
  href: string;
}

function getSuggestions(query: string): Suggestion[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: Suggestion[] = [];

  // Match categories
  for (const cat of CATEGORIES) {
    if (cat.label.toLowerCase().includes(q)) {
      results.push({
        type: "category",
        label: cat.label,
        href: `/shop?category=${cat.id}`,
      });
    }
    for (const sub of cat.subCategories) {
      if (sub.label.toLowerCase().includes(q)) {
        results.push({
          type: "subcategory",
          label: `${sub.label} – ${cat.label}`,
          href: `/shop?category=${cat.id}&sub=${sub.id}`,
        });
      }
    }
  }

  // Match products by name
  const matchedProducts = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(q)
  ).slice(0, 6);

  for (const p of matchedProducts) {
    results.push({
      type: "product",
      label: p.name,
      href: `/shop/${p.slug}`,
    });
  }

  return results.slice(0, 8);
}

interface SearchBarProps {
  className?: string;
  placeholder?: string;
  compact?: boolean;
}

export default function SearchBar({
  className = "",
  placeholder = "Search for pots, lights, pet toys and more...",
  compact = false,
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = getSuggestions(query);
  const showDropdown = focused && (query.trim().length > 0 ? suggestions.length > 0 : true);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setFocused(false);
    router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
  };

  const handleSelect = (href: string, label: string) => {
    setQuery(label.split(" – ")[0]);
    setFocused(false);
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const items = query.trim() ? suggestions : [];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter" && activeIndex >= 0 && items[activeIndex]) {
      e.preventDefault();
      handleSelect(items[activeIndex].href, items[activeIndex].label);
    } else if (e.key === "Escape") {
      setFocused(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <div
          className={`flex overflow-hidden rounded-lg border ${
            focused ? "border-blue shadow-md" : "border-gray-200"
          } transition-all`}
        >
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(-1); }}
            onFocus={() => setFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={`w-full bg-white px-4 text-sm text-yellow-600 outline-none placeholder:text-yellow-600 font-medium ${compact ? "py-2" : "py-2.5"}`}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); inputRef.current?.focus(); }}
              className="px-2 text-gray-400 hover:text-navy"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="submit"
            className={`flex items-center gap-1.5 bg-blue px-5 text-sm font-semibold text-white transition-colors hover:bg-navy ${compact ? "py-2" : ""}`}
          >
            <Search size={16} />
            {!compact && <span className="hidden sm:inline">Search</span>}
          </button>
        </div>
      </form>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-[200] mt-1.5 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
          {query.trim() === "" ? (
            /* Popular searches when no query */
            <div className="p-3">
              <p className="mb-2 flex items-center gap-1.5 px-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                <TrendingUp size={12} />
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2 px-2">
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleSelect(`/shop?search=${encodeURIComponent(term)}`, term)}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:border-blue hover:bg-cream hover:text-blue"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Matched suggestions */
            <ul>
              {suggestions.map((s, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => handleSelect(s.href, s.label)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                      activeIndex === i ? "bg-cream text-blue" : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Search
                      size={13}
                      className={
                        s.type === "category"
                          ? "text-blue"
                          : s.type === "subcategory"
                          ? "text-teal"
                          : "text-gray-300"
                      }
                    />
                    <span className="flex-1">{s.label}</span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        s.type === "category"
                          ? "bg-blue/10 text-blue"
                          : s.type === "subcategory"
                          ? "bg-teal/10 text-teal"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {s.type === "category" ? "Category" : s.type === "subcategory" ? "Range" : "Product"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
