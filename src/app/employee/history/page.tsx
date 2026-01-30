"use client";

import { useState, useEffect } from "react";

type Order = { id: string; district: string; order_status: string; total_amount: number };

export default function HistoryPage() {
    const [history, setHistory] = useState<Order[]>([]);
    const [user, setUser] = useState<{ name: string } | null>(null);

    useEffect(() => {
        const userStr = localStorage.getItem("vergo_user");
        if (userStr) {
            const u = JSON.parse(userStr);
            setUser(u);
            fetchHistory(u.id);
        }
    }, []);

    async function fetchHistory(empId: number) {
        try {
            const res = await fetch(`/api/orders?status=DISPATCHED&employee_id=${empId}`);
            if (res.ok) {
                const data = await res.json();
                setHistory(data);
            }
        } catch (e) { console.error(e); }
    }

    const totalDispatched = history.length;
    const totalSales = history.reduce((sum, item) => sum + (item.total_amount || 0), 0);
    const commission = totalSales * 0.02;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-xl font-bold dark:text-white">Dispatch History</h2>
                    <p className="text-sm text-gray-500">Employee: {user?.name}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold">Total Earnings (2%)</p>
                    <p className="text-3xl font-black text-green-600">LKR {commission.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-400">from {totalDispatched} orders</p>
                </div>
            </div>

            <div className="space-y-4">
                {history.length === 0 && <p className="text-gray-400 text-center py-8">No dispatched orders yet.</p>}
                {history.map(item => (
                    <div key={item.id} className="bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-sm flex justify-between items-center">
                        <div>
                            <h3 className="font-bold dark:text-gray-200">#{item.id.slice(0, 8)}</h3>
                            <p className="text-xs text-gray-500">{item.district}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-xs font-bold text-gray-400 border border-gray-200 px-2 py-1 rounded block mb-1">
                                {item.order_status}
                            </span>
                            <span className="text-xs font-medium">LKR {item.total_amount}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
