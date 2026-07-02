import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/products/[slug]
export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product || !product.isActive) {
    return NextResponse.json({ error: "Product nahi mila" }, { status: 404 });
  }

  return NextResponse.json({ product });
}
