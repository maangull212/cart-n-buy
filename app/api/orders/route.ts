import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// GET /api/orders — user ke sare orders
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;

  const orders = await prisma.order.findMany({
    where: { userId },
    include: {
      items: {
        include: { product: true },
      },
      address: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}

// POST /api/orders — new order place karo
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const { items, address, notes } = await req.json();

  // items = [{ productId, quantity, price }]
  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Cart khali hai" }, { status: 400 });
  }

  if (!address) {
    return NextResponse.json({ error: "Delivery address zaroori hai" }, { status: 400 });
  }

  // Save address
  const savedAddress = await prisma.address.create({
    data: {
      userId,
      fullName: address.fullName,
      phone: address.phone,
      street: address.street,
      city: address.city,
      postcode: address.postcode,
      country: address.country ?? "United Kingdom",
    },
  });

  // Calculate total
  const totalAmount = items.reduce(
    (sum: number, item: { price: number; quantity: number }) =>
      sum + item.price * item.quantity,
    0
  );

  // Create order
  const order = await prisma.order.create({
    data: {
      userId,
      addressId: savedAddress.id,
      totalAmount,
      notes,
      items: {
        create: items.map((item: { productId: number; quantity: number; price: number }) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });

  // Clear user's cart after order
  const cart = await prisma.cart.findUnique({ where: { userId } });
  if (cart) {
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }

  // Decrease stock
  for (const item of items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } },
    });
  }

  return NextResponse.json({ order }, { status: 201 });
}
