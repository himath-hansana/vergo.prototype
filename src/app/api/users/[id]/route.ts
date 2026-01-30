import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /api/users/[id] - Get single user details with stats
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const userId = parseInt(params.id);

        if (isNaN(userId)) {
            return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, role: true }
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        // Fetch Inventory held by this employee
        const inventory = await prisma.inventory.findMany({
            where: { owner_id: userId },
            include: { product: true }
        });

        // Fetch Orders dispatched by this employee (to calc revenue/performance)
        const orders = await prisma.order.findMany({
            where: {
                employee_id: userId,
                order_status: "DISPATCHED"
            }
        });

        // Calculate Stats
        const totalSales = orders.reduce((sum: number, order: any) => sum + (order.total_amount || 0), 0);
        const commission = totalSales * 0.02;
        const totalOrders = orders.length;

        // Group inventory by product for cleaner view
        // (Optional, but let's just return raw list for now and handle UI)

        return NextResponse.json({
            user,
            inventory, // Current stock they are holding
            stats: {
                totalSales,
                commission,
                totalOrders
            },
            recentOrders: orders.slice(0, 5) // Return last 5 orders for history preview
        });

    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: "Failed to fetch user details" }, { status: 500 });
    }
}
