"use client";

import { useState, useEffect } from "react";

// Types
type Order = {
    id: string;
    customer_name: string;
    district: string;
    total_amount: number;
    payment_method: string;
    payment_status: string;
    order_status: string;
};

import { useRouter } from "next/navigation";

// Types
// ...

export default function EmployeeDashboard() {
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchNewOrders();
        // In a real app, we'd use Pusher/Socket.io here for real-time updates
        const interval = setInterval(fetchNewOrders, 5000);
        return () => clearInterval(interval);
    }, []);

    async function fetchNewOrders() {
        try {
            // Fetch only NEW orders that are verified (paid or COD)
            // For prototype, we fetch all NEW and display.
            const res = await fetch("/api/orders?status=NEW");
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        } catch (e) { console.error(e); }
    }

    async function handleClaim(orderId: string) {
        if (!confirm("Claim this order?")) return;

        // Get User ID
        const userStr = localStorage.getItem("vergo_user");
        if (!userStr) {
            alert("Session Error. Please login again.");
            return;
        }
        const user = JSON.parse(userStr);

        setLoading(true);
        try {
            const res = await fetch("/api/orders/claim", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    orderId,
                    employeeId: user.id
                }),
            });

            if (res.ok) {
                // Optimistic UI update
                setOrders(prev => prev.filter(o => o.id !== orderId));
                router.push(`/employee/fulfillment`);
            } else {
                const err = await res.json();
                alert("Failed to claim: " + err.error);
                fetchNewOrders(); // Refresh to sync state
            }
        } catch (e) {
            console.error(e);
            alert("Network error");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-bold dark:text-white">Available Claims</h2>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                    Live
                </span>
            </div>

            {orders.length === 0 && (
                <div className="p-8 text-center text-gray-500 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
                    <p className="text-4xl mb-2">💤</p>
                    <p>No new orders available.</p>
                </div>
            )}

            {orders.map(order => (
                <div key={order.id} className="bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 active:scale-[0.98] transition-transform duration-100">
                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <span className="text-xs text-gray-500 font-mono">#{order.id.slice(0, 8)}</span>
                            <h3 className="font-bold text-lg dark:text-white">{order.district}</h3>
                        </div>
                        <span className="text-md font-bold text-gray-900 dark:text-gray-100">LKR {order.total_amount}</span>
                    </div>

                    <div className="flex gap-2 text-xs text-gray-500 mb-4">
                        <span className="px-2 py-1 bg-gray-100 dark:bg-zinc-700 rounded">{order.payment_method}</span>
                        {order.payment_status === 'PAID' || order.payment_status === 'VERIFIED' ? (
                            <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded font-bold">PAID</span>
                        ) : (
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 rounded font-bold">COD</span>
                        )}
                    </div>

                    <button
                        disabled={loading}
                        onClick={() => handleClaim(order.id)}
                        className="w-full py-3 bg-black dark:bg-white dark:text-black text-white rounded-lg font-bold text-sm shadow-md active:bg-gray-800 dark:active:bg-gray-200 transition"
                    >
                        CLAIM ORDER
                    </button>
                </div>
            ))}
        </div>
    );
}
