import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// POST /api/inventory/distribute - Move stock from Admin to Employee
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { inventoryId, targetEmployeeId, quantity, adminId } = body;

        if (!inventoryId || !targetEmployeeId || !quantity || !adminId) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        const qtyToMove = parseInt(quantity);
        const sourceInvId = parseInt(inventoryId);
        const targetEmpId = parseInt(targetEmployeeId);

        if (qtyToMove <= 0) {
            return NextResponse.json({ error: "Quantity must be positive" }, { status: 400 });
        }

        // Start Transaction
        const result = await prisma.$transaction(async (tx) => {
            // 1. Fetch Source Inventory
            const sourceItem = await tx.inventory.findUnique({
                where: { id: sourceInvId },
            });

            if (!sourceItem) {
                throw new Error("Source inventory not found");
            }

            // 2. Authorization Check (Must be owned by requester, who must be admin)
            if (sourceItem.owner_id !== parseInt(adminId)) {
                throw new Error("Unauthorized: You do not own this stock");
            }

            if (sourceItem.stock_quantity < qtyToMove) {
                throw new Error("Insufficient stock");
            }

            // 3. Decrement Source
            const updatedSource = await tx.inventory.update({
                where: { id: sourceInvId },
                data: {
                    stock_quantity: {
                        decrement: qtyToMove,
                    },
                },
            });

            // 4. Add to Target
            // Check if target employee already has this badge (product+size+color)?
            // "The Badge System": new inventory row where owner_id = Employee_ID.
            // We could check if they already have a row to merge, or just create new.
            // Ideally merge.

            const existingTargetItem = await tx.inventory.findFirst({
                where: {
                    owner_id: targetEmpId,
                    product_id: sourceItem.product_id,
                    size: sourceItem.size,
                    color: sourceItem.color,
                },
            });

            let targetItem;
            if (existingTargetItem) {
                targetItem = await tx.inventory.update({
                    where: { id: existingTargetItem.id },
                    data: {
                        stock_quantity: { increment: qtyToMove },
                    },
                });
            } else {
                targetItem = await tx.inventory.create({
                    data: {
                        owner_id: targetEmpId,
                        product_id: sourceItem.product_id,
                        size: sourceItem.size,
                        color: sourceItem.color,
                        stock_quantity: qtyToMove,
                    },
                });
            }

            return { updatedSource, targetItem };
        });

        return NextResponse.json(result);
    } catch (error: any) {
        console.error("Distribution error:", error);
        return NextResponse.json(
            { error: error.message || "Distribution failed" },
            { status: 500 }
        );
    }
}
