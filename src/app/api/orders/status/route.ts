import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { orderId, status } = body;

        const order = await prisma.order.update({
            where: { id: orderId },
            data: { order_status: status as any }
        });

        // Log it (simplified, ideally ActivityLog)

        return NextResponse.json(order);
    } catch (e) {
        return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}
