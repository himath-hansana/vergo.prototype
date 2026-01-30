"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                const data = await res.json();

                // Save User Context
                localStorage.setItem("vergo_user", JSON.stringify({
                    id: data.userId,
                    name: data.name,
                    role: data.role
                }));

                // Redirect based on role
                if (data.role === 'admin') router.push('/admin/dashboard');
                else if (data.role === 'employee') router.push('/employee/dashboard'); // To be built
                else router.push('/');
            } else {
                const err = await res.json();
                setError(err.error || "Login failed");
            }
        } catch (e) {
            setError("An unexpected error occurred");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-zinc-900">
            <div className="max-w-md w-full p-8 bg-white dark:bg-zinc-800 shadow-lg rounded-2xl">
                <h1 className="text-2xl font-bold mb-6 text-center dark:text-white">Vergo Access</h1>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Email</label>
                        <input
                            type="email"
                            className="w-full p-3 rounded-lg border dark:bg-zinc-900 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                            value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            placeholder="admin@vergo.wear"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Password</label>
                        <input
                            type="password"
                            className="w-full p-3 rounded-lg border dark:bg-zinc-900 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                            value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            placeholder="hashed_password_123"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-lg transition shadow-md"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center text-xs text-gray-400">
                    <p>Protected System. Authorized Personnel Only.</p>
                </div>
            </div>
        </div>
    );
}
