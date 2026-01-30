import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

// Secret key for JWT signing - in production use env var
const SECRET_KEY = new TextEncoder().encode(
    process.env.JWT_SECRET || 'fallback_secret_key_for_dev_only'
);

export async function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    const isAdminRoute = path.startsWith('/admin');
    const isEmployeeRoute = path.startsWith('/employee');

    // If it's not a protected route, continue
    if (!isAdminRoute && !isEmployeeRoute) {
        return NextResponse.next();
    }

    const token = request.cookies.get('token')?.value;

    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
        const { payload } = await jwtVerify(token, SECRET_KEY);
        const role = payload.role as string;

        if (isAdminRoute && role !== 'admin') {
            return NextResponse.redirect(new URL('/unauthorized', request.url));
        }

        if (isEmployeeRoute && role !== 'employee' && role !== 'admin') {
            return NextResponse.redirect(new URL('/unauthorized', request.url));
        }

        // Role is valid
        return NextResponse.next();
    } catch (error) {
        // Token is invalid
        return NextResponse.redirect(new URL('/login', request.url));
    }
}

export const config = {
    matcher: ['/admin/:path*', '/employee/:path*'],
};
