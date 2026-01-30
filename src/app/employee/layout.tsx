import Link from "next/link";
import { ReactNode } from "react";
import LogoutButton from "@/components/LogoutButton";

export default function EmployeeLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col h-screen bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-gray-100 font-sans">
            {/* Top Bar */}
            <header className="bg-white dark:bg-zinc-800 shadow-sm p-4 flex items-center justify-between sticky top-0 z-10 transition-colors">
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-600">
                    Vergo Logistics
                </h1>
                <div className="flex items-center gap-2">
                    <LogoutButton />
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-zinc-700 flex items-center justify-center text-xs font-bold">
                        EMP
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-4 pb-24">
                {children}
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 w-full bg-white dark:bg-zinc-800 border-t border-gray-200 dark:border-zinc-700 flex justify-around p-2 pb-safe transition-colors">
                <NavLink href="/employee/dashboard" label="Claims" icon="⚡" />
                <NavLink href="/employee/fulfillment" label="My Tasks" icon="📦" />
                <NavLink href="/employee/history" label="History" icon="📜" />
            </nav>
        </div>
    );
}

function NavLink({ href, label, icon }: { href: string; label: string; icon: string }) {
    return (
        <Link
            href={href}
            className="flex flex-col items-center justify-center w-full p-2 text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 active:text-green-700 transition"
        >
            <span className="text-2xl mb-1">{icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">{label}</span>
        </Link>
    );
}
