import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { SignJWT } from "jose";

const prisma = new PrismaClient();
const SECRET_KEY = new TextEncoder().encode(
    process.env.JWT_SECRET || 'fallback_secret_key_for_dev_only'
);

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        const user = await prisma.user.findUnique({ where: { email } });

        // In a real app, compare hashed password using bcrypt. 
        // For this prototype/demo, we are using plain text checks based on seed or simple match.
        // The seed had 'hashed_password_123'. 
        // We will check if password === user.password_hash (assuming we typed the "hash" literally for now)

        if (!user || user.password_hash !== password) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Create JWT
        const token = await new SignJWT({
            sub: user.id.toString(),
            role: user.role,
            name: user.name
        })
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('24h') // 24 hours
            .sign(SECRET_KEY);

        // Set Cookie
        const response = NextResponse.json({
            success: true,
            role: user.role,
            userId: user.id,
            name: user.name
        });
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        });

        return response;
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
