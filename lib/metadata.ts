import type { Metadata } from "next";
import { CATEGORIES } from "@/constants/categories";

// Build dynamic metadata for the shop page based on category/sub
export function generateShopMetadata(
  category: string | null,
  sub: string | null
): Metadata {
  if (!category) {
    return {
      title: "All Deals | Kitchen, Electricity, Home & Pet Essentials – Cart N Buy",
      description:
        "Browse 310+ products across Kitchen Utensils, Smart Lighting, Pet Toys, Beauty Tools, Fitness Gear, Car Accessories and more. Free UK delivery on orders over £35.",
    };
  }

  const cat = CATEGORIES.find((c) => c.id === category);
  const subCat = cat?.subCategories.find((s) => s.id === sub);
  const catLabel = cat?.label ?? category;
  const subLabel = subCat?.label;

  if (subLabel) {
    return {
      title: `${subLabel} – ${catLabel} | Cart N Buy`,
      description: `Shop the best ${subLabel.toLowerCase()} in our ${catLabel} range. Quality products at great prices with free UK delivery on orders over £35.`,
    };
  }

  const subNames = cat?.subCategories.map((s) => s.label).join(", ") ?? "";
  return {
    title: `${catLabel} | Cart N Buy`,
    description: `Explore our ${catLabel} collection including ${subNames}. Free UK delivery on orders over £35, 30-day returns and secure checkout.`,
  };
}

// Product detail page metadata
export function generateProductMetadata(
  name: string,
  description: string,
  price: number,
  category: string
): Metadata {
  const cat = CATEGORIES.find((c) => c.id === category);
  return {
    title: `${name} | Cart N Buy`,
    description: `${description} Buy ${name} from Cart N Buy for just £${price.toFixed(2)}. ${cat?.label ?? ""} range. Free UK delivery on orders over £35.`,
  };
}

export const DEFAULT_METADATA: Metadata = {
  title: "Cart N Buy | Kitchen, Electricity, Beauty, Fitness & Home Essentials UK",
  description:
    "Shop 310+ quality products at Cart N Buy — Kitchen Utensils & Storage, Smart Lighting, Pet Toys & Grooming, Beauty Tools, Fitness Accessories, Mobile Accessories and Car Accessories. Free UK delivery on orders over £35, 30-day hassle-free returns and secure checkout.",
};
