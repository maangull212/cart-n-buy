import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// PATCH /api/cart/[itemId] — quantity update
export async function PATCH(
  req: Request,
  { params }: { params: { itemId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const { quantity } = await req.json();
  const userId = (session.user as any).id;

  if (quantity <= 0) {
    // quantity 0 ya kam ho to item delete kar do
    await prisma.cartItem.delete({ where: { id: params.itemId } });
    return NextResponse.json({ message: "Item hata diya" });
  }

  const item = await prisma.cartItem.update({
    where: { id: params.itemId },
    data: { quantity },
    include: { product: true },
  });

  return NextResponse.json({ item });
}

// DELETE /api/cart/[itemId] — specific item remove
export async function DELETE(
  _req: Request,
  { params }: { params: { itemId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  await prisma.cartItem.delete({ where: { id: params.itemId } });
  return NextResponse.json({ message: "Item hata diya" });
}
