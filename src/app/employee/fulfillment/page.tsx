"use client";

import { useState, useEffect } from "react";

type Order = {
    id: string;
    customer_name: string;
    address: string;
    phone_primary: string;
    order_status: string;
};

export default function DispatchHub() { // Renamed from FulfillmentPage
    const [myOrders, setMyOrders] = useState<Order[]>([]);
    const [showScanner, setShowScanner] = useState(false);
    const [activeOrder, setActiveOrder] = useState<Order | null>(null);

    useEffect(() => {
        fetchMyTasks();
    }, []);

    async function fetchMyTasks() {
        const userStr = localStorage.getItem("vergo_user");
        if (!userStr) return;
        const user = JSON.parse(userStr);

        try {
            // Fetch both CLAIMED (if they skipped picking? No, strictly READY) and READY.
            // For now, let's fetch READY.
            // Actually, if I just claimed it, I went to Picking.
            // If I backed out, it's CLAIMED.
            // If I finished Picking, it's READY.
            // The Dispatch Hub should typically show READY orders.
            // Fetch both CLAIMED and READY orders so the user can see them immediately after claiming.
            const res = await fetch("/api/orders");
            const data = await res.json();
            // Filter where employee_id matches current user AND status is either CLAIMED or READY
            const mine = data.filter((o: any) =>
                o.employee_id === user.id &&
                (o.order_status === 'CLAIMED' || o.order_status === 'READY')
            );
            setMyOrders(mine);
        } catch (e) { console.error(e); }
    }

    function openScanner(order: Order) {
        setActiveOrder(order);
        setShowScanner(true);
    }

    async function handleRequestCourier(order: Order) {
        if (!confirm("Request Courier and mark this order as Dispatched?")) return;

        // 1. Open Koombiyo in new tab
        window.open("https://koombiyodelivery.lk/myaccount/addorders", "_blank");

        // 2. Mark as Dispatched in DB
        const userStr = localStorage.getItem("vergo_user");
        const user = JSON.parse(userStr || '{}');

        try {
            const res = await fetch("/api/orders/dispatch", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId: order.id, employeeId: user.id })
            });

            if (res.ok) {
                // Remove from list
                setMyOrders(prev => prev.filter(o => o.id !== order.id));
                alert("Order marked as Dispatched. 2% Commission added to History.");
            } else {
                alert("Failed to update status.");
            }
        } catch (e) { alert("Network Error"); }
    }

    async function handleScanComplete() {
        if (!activeOrder) return;
        // Mock Scan Success
        // Call Dispatch API
        const userStr = localStorage.getItem("vergo_user");
        const user = JSON.parse(userStr || '{}');

        try {
            const res = await fetch("/api/orders/dispatch", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId: activeOrder.id, employeeId: user.id })
            });

            if (res.ok) {
                const data = await res.json();
                window.location.href = `/waybill/${data.trackingNumber}?orderId=${activeOrder.id}`;
            } else {
                alert("Dispatch Logic Failed");
            }
        } catch (e) { alert("Network Error"); }
    }

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold dark:text-white">Dispatch Hub</h2>
            <p className="text-sm text-gray-500">Orders ready for courier handover.</p>

            {myOrders.length === 0 && (
                <div className="text-center py-10 bg-gray-50 dark:bg-zinc-800 rounded-xl border border-dashed border-gray-300">
                    <p className="text-gray-400">No packs ready. Go Pick items!</p>
                    <a href="/employee/dashboard" className="text-blue-600 font-bold text-sm mt-2 block">Back to Claims</a>
                </div>
            )}

            {myOrders.map(order => (
                <div key={order.id} className="bg-white dark:bg-zinc-800 p-5 rounded-xl shadow-md border-l-4 border-purple-500 relative overflow-hidden space-y-3">
                    <div className="flex justify-between items-start mb-1">
                        <div>
                            <h3 className="font-bold text-lg dark:text-white">{order.customer_name}</h3>
                            <p className="text-sm text-gray-500 font-mono">{order.id}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded font-bold ${order.order_status === 'READY' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                            {order.order_status}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => handleRequestCourier(order)}
                            className="py-3 bg-yellow-400 text-black rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-yellow-500 transition"
                        >
                            <span>🚚</span> Req. Courier
                        </button>
                        <button
                            onClick={() => openScanner(order)}
                            className="py-3 bg-purple-600 text-white rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-purple-700 transition"
                        >
                            <span>📷</span> Scan
                        </button>
                    </div>
                </div>
            ))}

            {/* Mock Scanner Modal */}
            {showScanner && (
                <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center text-white">
                    <div className="w-full max-w-sm aspect-[3/4] bg-gray-800 relative rounded-2xl overflow-hidden border-2 border-green-500">
                        {/* Camera Mock */}
                        <div className="absolute inset-0 flex items-center justify-center animate-pulse opacity-50">
                            <div className="w-64 h-1 bg-red-500 shadow-[0_0_10px_red]"></div>
                        </div>
                        <div className="absolute top-4 left-4 right-4 text-center bg-black/50 p-2 rounded">
                            Scan Waybill Barcode
                        </div>
                        <div className="absolute bottom-8 left-0 right-0 text-center">
                            <button
                                onClick={handleScanComplete}
                                className="bg-white text-black px-8 py-4 rounded-full font-bold shadow-xl active:scale-95 transition"
                            >
                                📸 SNAP
                            </button>
                        </div>
                        <button onClick={() => setShowScanner(false)} className="absolute top-4 right-4 text-2xl">✕</button>
                    </div>
                </div>
            )}
        </div>
    )
}
