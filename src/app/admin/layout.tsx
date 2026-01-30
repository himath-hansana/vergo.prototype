import Link from "next/link";
import { ReactNode } from "react";
import LogoutButton from "@/components/LogoutButton";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex h-screen bg-gray-100 dark:bg-zinc-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-zinc-800 border-r border-gray-200 dark:border-zinc-700 hidden md:flex flex-col">
                <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
                        Vergo Admin
                    </h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <NavLink href="/admin/dashboard" label="Dashboard" icon="📊" />
                    <NavLink href="/admin/inventory" label="Inventory & Stock" icon="📦" />
                    <NavLink href="/admin/orders" label="Order Verification" icon="✅" />
                    <NavLink href="/admin/employees" label="Employees" icon="👥" />
                </nav>
                <div className="p-4 border-t border-gray-200 dark:border-zinc-700">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                                AD
                            </div>
                            <div>
                                <p className="text-sm font-medium dark:text-white">Admin User</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">admin@vergo.wear</p>
                            </div>
                        </div>
                        <LogoutButton />
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}

function NavLink({ href, label, icon }: { href: string; label: string; icon: string }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700/50 transition-colors font-medium"
        >
            <span className="text-xl">{icon}</span>
            {label}
        </Link>
    );
}
