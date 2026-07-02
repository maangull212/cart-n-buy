import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// GET /api/orders/[orderId]
export async function GET(
  _req: Request,
  { params }: { params: { orderId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Login karein" }, { status: 401 });
  }

  const userId = (session.user as any).id;

  const order = await prisma.order.findUnique({
    where: { id: params.orderId },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Order nahi mila" }, { status: 404 });
  }

  // Only owner or admin can view
  if (order.userId !== userId) {
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  return NextResponse.json({ order });
}

// PATCH /api/orders/[orderId] — admin: status update
export async function PATCH(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== "ADMIN") {
    return NextResponse.json({ error: "Sirf admin kar sakta hai" }, { status: 403 });
  }

  const { status } = await req.json();

  const order = await prisma.order.update({
    where: { id: params.orderId },
    data: { status },
  });

  return NextResponse.json({ order });
}
