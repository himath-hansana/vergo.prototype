"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Mock implementation of picking
export default function PickingPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [order, setOrder] = useState<any>(null);
    const [items, setItems] = useState<any[]>([]);
    const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

    useEffect(() => {
        // In real app, fetch /api/orders/params.id
        // For now we mock or fetch list and find
        fetchOrder();
    }, []);

    async function fetchOrder() {
        try {
            const res = await fetch(`/api/orders`); // Should be by ID
            const data = await res.json();
            const found = data.find((o: any) => o.id === params.id);
            if (found) {
                setOrder(found);
                // Mock items since we don't have OrderItems table yet
                setItems([
                    { id: 1, name: "Blue Denim Jeans", size: "M", qty: 1, stock_in_bag: 4 },
                    { id: 2, name: "White T-Shirt", size: "L", qty: 2, stock_in_bag: 10 }
                ]);
            }
        } catch (e) { }
    }

    const allChecked = items.length > 0 && items.every(i => checkedItems[i.id]);

    async function handleReadyToPack() {
        // API call to update status to READY
        try {
            // We need an endpoint for status update. 
            // reusing dispatch or creating new? 
            // Let's assume we create a generic status update endpoint or use dispatch with status param?
            // I will create a specific action for this.
            // For prototype, I will just call a new API /api/orders/ready
            const res = await fetch("/api/orders/status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId: params.id, status: "READY" })
            });

            if (res.ok) {
                // Navigate to Fulfillment (Scan Hub)
                router.push("/employee/fulfillment");
            }
        } catch (e) { }
    }

    if (!order) return <div className="p-8">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 pb-20">
            <div className="bg-white dark:bg-zinc-800 p-4 shadow-sm sticky top-0 z-10">
                <div className="flex justify-between items-center mb-2">
                    <h1 className="text-xl font-bold dark:text-white">Active Pick</h1>
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded font-bold">PICKING</span>
                </div>
                <p className="font-mono text-sm text-gray-500">{order.id}</p>
            </div>

            <div className="p-4 space-y-4">
                {items.map(item => (
                    <label key={item.id} className={`flex items-start gap-4 p-4 rounded-xl border-2 transition ${checkedItems[item.id] ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-transparent bg-white dark:bg-zinc-800 shadow-sm'}`}>
                        <input type="checkbox" className="w-6 h-6 mt-1 rounded text-green-600 focus:ring-green-500"
                            checked={!!checkedItems[item.id]}
                            onChange={e => setCheckedItems({ ...checkedItems, [item.id]: e.target.checked })}
                        />
                        <div className="flex-1">
                            <h3 className="font-bold dark:text-gray-200">{item.name}</h3>
                            <p className="text-sm text-gray-500 mb-2">Size: {item.size} • Qty: {item.qty}</p>
                            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded w-fit">
                                <span>🎒 IN BAG: {item.stock_in_bag}</span>
                            </div>
                        </div>
                    </label>
                ))}
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-zinc-800 border-t border-gray-200 dark:border-zinc-700">
                <button
                    onClick={handleReadyToPack}
                    disabled={!allChecked}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition ${allChecked
                            ? 'bg-black text-white dark:bg-white dark:text-black shadow-lg hover:scale-[1.02]'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {allChecked ? "READY TO PACK" : "COMPLETE CHECKLIST"}
                </button>
            </div>
        </div>
    )
}
