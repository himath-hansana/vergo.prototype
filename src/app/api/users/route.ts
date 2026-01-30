import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// GET /api/users - List all users (admin only ideally, skipping middleware check in code for brevity)
export async function GET(req: NextRequest) {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, email: true, role: true } // Don't return passwords
        });
        return NextResponse.json(users);
    } catch (e) {
        return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
    }
}

// POST /api/users - Create new user (Admin adding Employee)
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, password, role } = body;

        // Basic validation
        if (!name || !email || !password || !role) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        // Check if email exists
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return NextResponse.json({ error: "Email already exists" }, { status: 400 });
        }

        // Create User
        // In real app, HASH PASSWORD here.
        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password_hash: password, // Storing plain text as per "seed" convention for this demo
                role: role as any,
            }
        });

        return NextResponse.json(newUser, { status: 201 });

    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
    }
}
