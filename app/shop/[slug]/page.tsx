import { notFound } from "next/navigation";
import { Metadata } from "next";
import prisma from "@/lib/prisma";
import { generateProductMetadata } from "@/lib/metadata";
import ProductClient from "./ProductClient";

// Generate realistic "uses" and "how it works" from product name and category
function getProductDetails(name: string, category: string) {
  const catMap: Record<string, { uses: string[]; howItWorks: string }> = {
    kitchen: {
      uses: [
        `Perfect for everyday cooking and meal preparation`,
        `Ideal for home chefs and professional kitchen use`,
        `Great for batch cooking and food preparation`,
        `Suitable for all standard kitchen tasks`,
      ],
      howItWorks: `This kitchen tool is crafted from high-quality materials for durability and ease of use. Its ergonomic design ensures a comfortable grip during extended use. Simply use as required — clean thoroughly after each use and store in a dry place.`,
    },
    electricity: {
      uses: [
        `Compatible with standard UK plug sockets`,
        `Energy-efficient for everyday home use`,
        `Safe for continuous operation`,
        `Ideal for home, office, or workshop settings`,
      ],
      howItWorks: `Plug into any standard UK 240V socket. The device is built with safety cut-off mechanisms and energy-saving technology. Follow the included instruction guide for setup and optimal use.`,
    },
    "home-pets": {
      uses: [
        `Suitable for both indoor and outdoor home use`,
        `Safe for use around children and pets`,
        `Designed for long-lasting everyday performance`,
        `Easy to clean and maintain`,
      ],
      howItWorks: `Designed with home comfort in mind, this product is easy to set up and requires minimal maintenance. Follow the simple instructions provided and enjoy a seamless home experience.`,
    },
    garden: {
      uses: [
        `Perfect for garden maintenance and landscaping`,
        `Suitable for all soil types and garden sizes`,
        `Ideal for both beginners and experienced gardeners`,
        `Durable enough for seasonal outdoor use`,
      ],
      howItWorks: `Built for outdoor conditions, this garden product is weather-resistant and easy to operate. Simply follow the included guide for best results and store indoors after use to extend its lifespan.`,
    },
    sports: {
      uses: [
        `Suitable for home workouts and gym sessions`,
        `Ideal for beginners and fitness enthusiasts`,
        `Supports a wide range of exercises`,
        `Compact and easy to store when not in use`,
      ],
      howItWorks: `Follow the included workout guide to get started. This product is designed with safety and performance in mind, engineered to support your fitness goals with every use.`,
    },
    beauty: {
      uses: [
        `Safe for daily skincare and beauty routines`,
        `Suitable for all skin types`,
        `Dermatologically tested for sensitive skin`,
        `Compact design ideal for travel`,
      ],
      howItWorks: `Apply or use as directed on the packaging. The product is formulated with gentle, effective ingredients. For best results, incorporate into your regular daily beauty routine.`,
    },
  };

  const details = catMap[category] ?? catMap["kitchen"];
  return details;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });
  if (!product) return {};
  
  return generateProductMetadata(product.name, product.description, product.price, product.category);
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });

  if (!product || !product.isActive) {
    notFound();
  }

  const details = getProductDetails(product.name, product.category);

  // Find some related products from the same subCategory
  const related = await prisma.product.findMany({
    where: { subCategory: product.subCategory, slug: { not: product.slug }, isActive: true },
    take: 4
  });

  return <ProductClient product={product as any} details={details} related={related as any} />;
}
