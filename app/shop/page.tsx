import { Metadata } from "next";
import { generateShopMetadata } from "@/lib/metadata";
import ShopClient from "./ShopClient";

// Next.js passes searchParams to Server Components in the app directory
export async function generateMetadata({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}): Promise<Metadata> {
  const category = typeof searchParams.category === "string" ? searchParams.category : null;
  const sub = typeof searchParams.sub === "string" ? searchParams.sub : null;
  const search = typeof searchParams.search === "string" ? searchParams.search : null;

  if (search) {
    return {
      title: `Search results for "${search}" | Cart N Buy`,
      description: `Shop search results for "${search}" at Cart N Buy. Quality kitchenware, electricals, and home & pet essentials. Free UK delivery on orders over £35.`,
    };
  }

  return generateShopMetadata(category, sub);
}

import prisma from "@/lib/prisma";

export default async function ShopPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" }
  });
  
  return <ShopClient initialProducts={products} />;
}
