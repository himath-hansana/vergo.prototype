import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /api/inventory - List all inventory (optional, for debugging/admin view)
export async function GET(req: NextRequest) {
    const inventory = await prisma.inventory.findMany({
        include: {
            product: true,
            owner: {
                select: {
                    id: true,
                    name: true,
                    role: true,
                },
            },
        },
    });
    return NextResponse.json(inventory);
}

// POST /api/inventory - Admin Stock Intake
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { productId, size, color, quantity, adminId } = body;

        // Validate inputs
        if (!productId || !size || !color || !quantity || !adminId) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Verify User is Admin
        const admin = await prisma.user.findUnique({
            where: { id: parseInt(adminId) },
        });

        if (!admin || admin.role !== "admin") {
            return NextResponse.json(
                { error: "Unauthorized: User is not an admin" },
                { status: 403 }
            );
        }

        // Create Inventory Record
        const newItem = await prisma.inventory.create({
            data: {
                product_id: parseInt(productId),
                size,
                color,
                stock_quantity: parseInt(quantity),
                owner_id: parseInt(adminId),
            },
        });

        return NextResponse.json(newItem, { status: 201 });
    } catch (error) {
        console.error("Inventory intake error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
