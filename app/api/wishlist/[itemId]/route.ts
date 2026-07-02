import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// DELETE /api/wishlist/[itemId]
export async function DELETE(
  _req: Request,
  { params }: { params: { itemId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  await prisma.wishlistItem.delete({ where: { id: params.itemId } });
  return NextResponse.json({ message: "Wishlist se hata diya" });
}
