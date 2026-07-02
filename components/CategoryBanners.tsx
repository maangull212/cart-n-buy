"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const BANNERS = [
  { id: "mobile-accessories", src: "/banners/mobile.png", alt: "Mobile Accessories" },
  { id: "beauty-tools", src: "/banners/beauty-tools.jpg", alt: "Beauty Tools" },
  { id: "fitness-wellness", src: "/banners/fitness-wellness.jpg", alt: "Fitness & Wellness" },
  { id: "car-accessories", src: "/banners/car.png", alt: "Car Accessories" },
  { id: "jewellery-bags", src: "/banners/jewellery-bags.jpg", alt: "Jewellery & Bags" },
];

export default function CategoryBanners({ category, isDefaultView }: { category: string | null, isDefaultView: boolean }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 1.5 seconds on default view
  useEffect(() => {
    if (!isDefaultView) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isDefaultView]);

  if (isDefaultView) {
    return (
      <div className="relative mb-10 w-full overflow-hidden rounded-2xl shadow-sm aspect-[2.5/1]">
        {BANNERS.map((banner, idx) => (
          <Link key={banner.id} href={`/shop?category=${banner.id}`}>
            <div
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                className="object-fill"
                priority={idx === 0}
              />
            </div>
          </Link>
        ))}
        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
          {BANNERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? "w-8 bg-navy" : "w-2 bg-white/70 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    );
  }

  // If a specific category is selected and we have a banner for it
  const matchedBanner = BANNERS.find((b) => b.id === category);
  
  if (matchedBanner) {
    return (
      <div className="relative mb-10 w-full overflow-hidden rounded-2xl shadow-sm aspect-[2.5/1]">
        <Image
          src={matchedBanner.src}
          alt={matchedBanner.alt}
          fill
          className="object-fill"
          priority
        />
      </div>
    );
  }

  return null;
}
