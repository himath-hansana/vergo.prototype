"use client";

import { useState, useEffect } from "react";

// Simplified Order Type
interface Order {
    id: string;
    customer_name: string;
    payment_method: string;
    payment_status: string;
    order_status: string;
    total_amount: number;
    payment_proof_img?: string;
}

export default function OrderVerificationPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {
        try {
            const res = await fetch("/api/orders?status=NEW"); // Fetch defaults to NEW for now, but verification needs PENDING payments?
            // Wait, "Bank Transfer Verification: Admin sees ... Approval Queue ... changes order_status from Pending to New".
            // So detailed workflow says:
            // If Bank Transfer: Order created as Status: PENDING_VERIFICATION (or just NEW with Payment Pending?)
            // Let's assume we filter by logic.
            // Since I don't have PENDING_VERIFICATION in Enum (I have PaymentStatus: PENDING), I'll search for those.
            // Actually my OrderStatus enum has NEW.
            // Let's just fetch all and filter client side for prototype or adjust API.
            // Better: Fetch /api/orders and we'll display them.

            const res2 = await fetch("/api/orders");
            if (res2.ok) {
                const data = await res2.json();
                setOrders(data);
            }
        } catch (e) { console.error(e); }
    }

    // Filter for orders that need verification
    // Bank Transfer + Payment Pending
    const verificationQueue = orders.filter(
        o => o.payment_method === 'BANK_TRANSFER' && o.payment_status === 'PENDING'
    );

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    async function handleVerify(orderId: string, status: 'VERIFIED' | 'REJECTED') {
        if (!confirm(`Are you sure you want to ${status} this payment?`)) return;

        try {
            const res = await fetch("/api/orders/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId, status })
            });

            if (res.ok) {
                alert(`Order Payment ${status}`);
                fetchOrders(); // Refresh list
            } else {
                alert("Failed to update status");
            }
        } catch (e) {
            console.error(e);
            alert("Network Error");
        }
    }

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold dark:text-white">Payment Verification</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {verificationQueue.length === 0 && (
                    <div className="col-span-full p-12 text-center bg-white dark:bg-zinc-800 rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 text-gray-500">
                        No orders pending verification.
                    </div>
                )}

                {verificationQueue.map(order => (
                    <div key={order.id} className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 overflow-hidden flex flex-col">
                        {/* Image Preview Area */}
                        <div className="h-48 bg-gray-100 dark:bg-zinc-900 flex items-center justify-center relative cursor-pointer" onClick={() => setSelectedImage(order.payment_proof_img || null)}>
                            {order.payment_proof_img ? (
                                <img src={order.payment_proof_img} alt="Proof" className="h-full w-full object-cover hover:opacity-90 transition" />
                            ) : (
                                <span className="text-gray-400">No Image Uploaded</span>
                            )}
                            <div className="absolute top-2 right-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded">
                                PENDING
                            </div>
                        </div>

                        <div className="p-4 flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-lg dark:text-white">{order.customer_name}</h3>
                                    <p className="text-xs text-gray-500">Order #{order.id}</p>
                                </div>
                                <span className="text-lg font-bold text-green-600">LKR {order.total_amount}</span>
                            </div>

                            <div className="space-y-2 mt-4">
                                <button
                                    onClick={() => handleVerify(order.id, 'VERIFIED')}
                                    className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                                >
                                    <span>✅</span> Approve Payment
                                </button>
                                <button
                                    onClick={() => handleVerify(order.id, 'REJECTED')}
                                    className="w-full py-2 border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20 dark:text-red-400 rounded-lg font-medium transition"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Image Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
                    <img src={selectedImage} className="max-w-full max-h-screen rounded shadow-2xl" />
                </div>
            )}
        </div>
    );
}
