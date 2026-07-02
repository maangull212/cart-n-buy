import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// GET /api/wishlist
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;

  const wishlist = await prisma.wishlist.findUnique({
    where: { userId },
    include: {
      items: {
        include: { product: true },
        orderBy: { id: "asc" },
      },
    },
  });

  return NextResponse.json({ items: wishlist?.items ?? [] });
}

// POST /api/wishlist — product add
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const { productId } = await req.json();

  if (!productId) {
    return NextResponse.json({ error: "productId zaroori hai" }, { status: 400 });
  }

  let wishlist = await prisma.wishlist.findUnique({ where: { userId } });
  if (!wishlist) {
    wishlist = await prisma.wishlist.create({ data: { userId } });
  }

  // Already wishlisted? ignore
  const existing = await prisma.wishlistItem.findUnique({
    where: { wishlistId_productId: { wishlistId: wishlist.id, productId } },
  });

  if (existing) {
    return NextResponse.json({ message: "Pehle se wishlist mein hai" });
  }

  const item = await prisma.wishlistItem.create({
    data: { wishlistId: wishlist.id, productId },
    include: { product: true },
  });

  return NextResponse.json({ item });
}
