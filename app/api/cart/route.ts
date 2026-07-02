import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// GET /api/cart — user ki cart
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;

  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: { product: true },
        orderBy: { id: "asc" },
      },
    },
  });

  return NextResponse.json({ items: cart?.items ?? [] });
}

// POST /api/cart — product add karo
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const { productId, quantity = 1 } = await req.json();

  if (!productId) {
    return NextResponse.json({ error: "productId zaroori hai" }, { status: 400 });
  }

  // Find or create cart
  let cart = await prisma.cart.findUnique({ where: { userId } });
  if (!cart) {
    cart = await prisma.cart.create({ data: { userId } });
  }

  // Upsert cart item
  const item = await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId } },
    update: { quantity: { increment: quantity } },
    create: { cartId: cart.id, productId, quantity },
    include: { product: true },
  });

  return NextResponse.json({ item });
}

// DELETE /api/cart — cart clear karo
export async function DELETE() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;

  const cart = await prisma.cart.findUnique({ where: { userId } });
  if (cart) {
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }

  return NextResponse.json({ message: "Cart khali ho gayi" });
}
