"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EmployeeDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) fetchUser();
    }, [params.id]);

    async function fetchUser() {
        try {
            const res = await fetch(`/api/users/${params.id}`);
            if (res.ok) {
                const json = await res.json();
                setData(json);
            } else {
                alert("User not found");
                router.push("/admin/employees");
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <div className="p-10 text-gray-500">Loading profile...</div>;
    if (!data || !data.stats) return <div className="p-10 text-red-500">Error loading data</div>;

    const { user, inventory, stats } = data;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => router.back()} className="text-gray-500 hover:bg-gray-100 p-2 rounded-lg">
                    ← Back
                </button>
                <div>
                    <h2 className="text-3xl font-bold dark:text-white flex items-center gap-3">
                        {user.name}
                        <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{user.role}</span>
                    </h2>
                    <p className="text-gray-500">{user.email} • ID: #{user.id}</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
                    <p className="text-sm text-gray-500 uppercase font-bold">Total Sales</p>
                    <p className="text-3xl font-bold dark:text-white mt-1">LKR {stats.totalSales.toLocaleString()}</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
                    <p className="text-sm text-gray-500 uppercase font-bold">Commission (2%)</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">LKR {stats.commission.toLocaleString()}</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
                    <p className="text-sm text-gray-500 uppercase font-bold">Orders Dispatched</p>
                    <p className="text-3xl font-bold text-purple-600 mt-1">{stats.totalOrders}</p>
                </div>
            </div>

            {/* Inventory Holding Table */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold dark:text-white">Current Inventory Holding</h3>
                <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-zinc-700/50 text-gray-500 dark:text-gray-400">
                            <tr>
                                <th className="p-4">Item</th>
                                <th className="p-4">Size / Color</th>
                                <th className="p-4 text-right">Qty in Hand</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-zinc-700">
                            {inventory.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="p-8 text-center text-gray-400">
                                        No active inventory assigned.
                                    </td>
                                </tr>
                            )}
                            {inventory.map((item: any) => (
                                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-zinc-700/30">
                                    <td className="p-4">
                                        <p className="font-bold dark:text-white">{item.product.name}</p>
                                        <p className="text-xs text-gray-500">ID: {item.product_id}</p>
                                    </td>
                                    <td className="p-4 dark:text-gray-300">
                                        <span className="bg-gray-100 dark:bg-zinc-600 px-2 py-1 rounded text-xs mr-2">{item.size}</span>
                                        <span className="bg-gray-100 dark:bg-zinc-600 px-2 py-1 rounded text-xs">{item.color}</span>
                                    </td>
                                    <td className="p-4 text-right font-mono font-bold dark:text-white">
                                        {item.stock_quantity}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
