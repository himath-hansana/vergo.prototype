import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// POST /api/orders/claim
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { orderId, employeeId } = body;

        if (!orderId || !employeeId) {
            return NextResponse.json(
                { error: "Missing orderId or employeeId" },
                { status: 400 }
            );
        }

        const empId = parseInt(employeeId);

        // Transaction to ensure atomicity
        const result = await prisma.$transaction(async (tx) => {
            // 1. Fetch Order with Lock (Prisma doesn't easily support SELECT FOR UPDATE across DBs, 
            // but we can check status within transaction or use optimistic locking if versioned, 
            // or rely on the atomic update's "where" clause).

            // We will use the Atomic Update method: Update where id=X AND status=NEW.
            // If count is 0, it was already claimed.

            const updatedOrder = await tx.order.updateMany({
                where: {
                    id: orderId,
                    order_status: "NEW", // Critical: Concurrency control
                },
                data: {
                    order_status: "CLAIMED",
                    employee_id: empId,
                },
            });

            if (updatedOrder.count === 0) {
                throw new Error("Order is no longer available or already claimed.");
            }

            // Fetch the updated record to return
            return await tx.order.findUnique({ where: { id: orderId } });
        });

        return NextResponse.json(result);
    } catch (error: any) {
        console.error("Claim error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to claim order" },
            { status: 409 } // Conflict
        );
    }
}
