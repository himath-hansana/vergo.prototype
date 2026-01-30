
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
};

export default function EmployeesPage() {
    const [employees, setEmployees] = useState<User[]>([]);
    const [showModal, setShowModal] = useState(false);

    // Form State
    const [form, setForm] = useState({ name: "", email: "", password: "password123", role: "employee" });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        try {
            const res = await fetch("/api/users");
            if (res.ok) {
                const data = await res.json();
                setEmployees(data);
            }
        } catch (e) { console.error(e); }
    }

    async function handleAddEmployee(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            if (res.ok) {
                alert("Employee Created Successfully!");
                setShowModal(false);
                fetchUsers();
                setForm({ name: "", email: "", password: "password123", role: "employee" }); // Reset
            } else {
                const err = await res.json();
                alert("Error: " + err.error);
            }
        } catch (e) { alert("Network Error"); }
        finally { setLoading(false); }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold dark:text-white">Employees</h2>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                    + Add New Employee
                </button>
            </div>

            {/* List of Employees */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-zinc-700/50 text-gray-500 dark:text-gray-400">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-zinc-700">
                        {employees.map(emp => (
                            <tr key={emp.id} className="hover:bg-gray-50 dark:hover:bg-zinc-700/30">
                                <td className="p-4 dark:text-gray-300">#{emp.id}</td>
                                <td className="p-4 font-bold dark:text-white">
                                    <Link href={`/admin/employees/${emp.id}`} className="hover:underline hover:text-blue-600">
                                        {emp.name}
                                    </Link>
                                </td>
                                <td className="p-4 text-gray-500">{emp.email}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs uppercase font-bold ${emp.role === 'admin'
                                        ? 'bg-purple-100 text-purple-800'
                                        : 'bg-blue-100 text-blue-800'
                                        }`}>
                                        {emp.role}
                                    </span>
                                </td>
                                <td className="p-4"><span className="text-green-500 font-bold">● Active</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Employee Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h2 className="text-2xl font-bold mb-4 dark:text-white">Add New Employee</h2>
                        <form onSubmit={handleAddEmployee} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-400">Full Name</label>
                                <input required type="text" className="w-full p-2 border rounded dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-400">Email Address</label>
                                <input required type="email" className="w-full p-2 border rounded dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="staff@vergo.wear" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-400">Password</label>
                                <input required type="text" className="w-full p-2 border rounded dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                    value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-400">Role</label>
                                <select className="w-full p-2 border rounded dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                    value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                                    <option value="employee">Employee</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <div className="flex gap-2 pt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 border rounded hover:bg-gray-100 dark:hover:bg-zinc-700 dark:border-zinc-600 dark:text-white">Cancel</button>
                                <button type="submit" disabled={loading} className="flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-bold">
                                    {loading ? "Creating..." : "Create User"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
