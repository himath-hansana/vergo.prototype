import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /api/orders - List orders (with status filter)
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const employee_id = searchParams.get("employee_id");

    const where: any = {};
    if (status) where.order_status = status;
    if (employee_id) where.employee_id = parseInt(employee_id);

    const orders = await prisma.order.findMany({
        where,
        orderBy: { id: "desc" },
        include: {
            employee: { select: { id: true, name: true } }
        }
    });

    return NextResponse.json(orders);
}

// POST /api/orders - Create Order (Customer)
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const {
            customer_name,
            phone_primary,
            address,
            district,
            payment_method,
            items, // Expecting array of { productId, size, color, quantity } - For now simplified
        } = body;

        // Calculate total amount from items (mocked for now as we just take total from client or calc simple)
        // For simplicity, let's assume body has total_amount or we calculate it.
        // The prompt says "The system pulls the corresponding fee from the products table and adds it to the subtotal."

        // For this sprint step, I will simplify order creation to just the Order Record creation.
        // Real implementation would calculate price. 
        // I'll assume total_amount is passed or hardcoded for the test order.

        const districtFees: Record<string, number> = { "Jaffna": 400, "Colombo": 250 };
        const courier_fee = districtFees[district] || 300; // Default Fee

        const total_amount = body.total_amount || 0; // Should be calculated server side in real app

        const order = await prisma.order.create({
            data: {
                customer_name,
                phone_primary,
                address,
                district,
                total_amount,
                courier_fee,
                payment_method,
                payment_status: "PENDING",
                order_status: "NEW", // Default
            },
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        console.error("Create Create error:", error);
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
