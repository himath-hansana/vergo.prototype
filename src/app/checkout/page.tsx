"use client";

import { useState, useMemo } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { cart, total, clearCart } = useCart();
    const router = useRouter();

    const [form, setForm] = useState({
        name: "", phone: "", address: "", district: "Colombo", paymentMethod: "COD", paymentProof: ""
    });

    // District Fees (Mock)
    const districtFees: Record<string, number> = {
        "Colombo": 250,
        "Galle": 350,
        "Jaffna": 400,
        "Kandy": 300,
        "Trincomalee": 450
    };

    const deliveryFee = districtFees[form.district] || 300;
    const grandTotal = total + deliveryFee;

    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customer_name: form.name,
                    phone_primary: form.phone,
                    address: form.address,
                    district: form.district,
                    payment_method: form.paymentMethod === 'COD' ? 'COD' : 'BANK_TRANSFER',
                    items: cart,
                    total_amount: grandTotal,
                    payment_proof_img: form.paymentProof
                })
            });

            if (res.ok) {
                clearCart();
                const order = await res.json();
                alert(`Order Placed Successfully! Order ID: ${order.id}`);
                router.push("/");
            } else {
                alert("Failed to place order");
            }
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 flex-col gap-4">
                <h1 className="text-2xl font-bold">Your Cart is Empty</h1>
                <button onClick={() => router.back()} className="text-blue-600 underline">Go Shopping</button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Form Section */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold dark:text-white mb-2">Checkout</h2>
                        <p className="text-gray-500">Enter your delivery details.</p>
                    </div>

                    <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-sm">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Full Name</label>
                                <input required type="text" className="w-full p-3 border rounded-lg dark:bg-zinc-900 dark:border-zinc-700"
                                    onChange={e => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Phone Number</label>
                                <input required type="tel" className="w-full p-3 border rounded-lg dark:bg-zinc-900 dark:border-zinc-700"
                                    onChange={e => setForm({ ...form, phone: e.target.value })} />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Address</label>
                                <textarea required className="w-full p-3 border rounded-lg dark:bg-zinc-900 dark:border-zinc-700 h-24"
                                    onChange={e => setForm({ ...form, address: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">District</label>
                                <select className="w-full p-3 border rounded-lg dark:bg-zinc-900 dark:border-zinc-700"
                                    value={form.district} onChange={e => setForm({ ...form, district: e.target.value })}>
                                    {Object.keys(districtFees).map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Delivery Fee</label>
                                <div className="w-full p-3 bg-gray-100 dark:bg-zinc-700 rounded-lg text-gray-500">
                                    LKR {deliveryFee}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold dark:text-gray-300">Payment Method</h3>
                            <div className="flex gap-4">
                                <label className={`flex-1 border p-4 rounded-xl cursor-pointer transition ${form.paymentMethod === 'COD' ? 'border-black bg-black text-white' : 'border-gray-200'}`}>
                                    <input type="radio" name="payment" value="COD" className="hidden"
                                        checked={form.paymentMethod === 'COD'} onChange={() => setForm({ ...form, paymentMethod: 'COD' })} />
                                    <div className="font-bold text-center">Cash on Delivery</div>
                                </label>
                                <label className={`flex-1 border p-4 rounded-xl cursor-pointer transition ${form.paymentMethod === 'BANK' ? 'border-black bg-black text-white' : 'border-gray-200'}`}>
                                    <input type="radio" name="payment" value="BANK" className="hidden"
                                        checked={form.paymentMethod === 'BANK'} onChange={() => setForm({ ...form, paymentMethod: 'BANK' })} />
                                    <div className="font-bold text-center">Bank Transfer</div>
                                </label>
                            </div>

                            {form.paymentMethod === 'BANK' && (
                                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 rounded-lg text-sm text-yellow-800 dark:text-yellow-200 space-y-3">
                                    <p>Please upload your transfer slip/receipt.</p>
                                    <input
                                        type="file"
                                        accept="image/*,application/pdf"
                                        required={form.paymentMethod === 'BANK'}
                                        onChange={async (e) => {
                                            if (e.target.files?.[0]) {
                                                const file = e.target.files[0];
                                                const formData = new FormData();
                                                formData.append("file", file);

                                                // Quick mock upload simulation/actual upload
                                                try {
                                                    const res = await fetch("/api/upload", { method: "POST", body: formData });
                                                    if (res.ok) {
                                                        const data = await res.json();
                                                        setForm({ ...form, paymentProof: data.url });
                                                    }
                                                } catch (err) { console.error(err); }
                                            }
                                        }}
                                        className="block w-full text-sm text-slate-500
                                          file:mr-4 file:py-2 file:px-4
                                          file:rounded-full file:border-0
                                          file:text-sm file:font-semibold
                                          file:bg-yellow-100 file:text-yellow-700
                                          hover:file:bg-yellow-200"
                                    />
                                    {form.paymentProof && <p className="text-green-600 font-bold text-xs">✓ Uploaded</p>}
                                </div>
                            )}
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold dark:text-white mb-2">Order Summary</h2>
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-700">
                        <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                            {cart.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center">
                                    <div>
                                        <p className="font-bold dark:text-white">{item.name}</p>
                                        <p className="text-xs text-gray-500">{item.size} / {item.color} x {item.quantity}</p>
                                    </div>
                                    <p className="font-medium">LKR {item.price * item.quantity}</p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-200 dark:border-zinc-700 pt-4 space-y-2">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span>LKR {total}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Delivery ({form.district})</span>
                                <span>LKR {deliveryFee}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold mt-4 pt-4 border-t border-gray-200 dark:border-zinc-700">
                                <span>Total</span>
                                <span>LKR {grandTotal}</span>
                            </div>
                        </div>

                        <button
                            form="checkout-form"
                            disabled={loading || (form.paymentMethod === 'BANK' && !form.paymentProof)}
                            className="w-full mt-8 py-4 bg-black dark:bg-white text-white dark:text-black font-bold text-lg rounded-xl hover:scale-[1.02] transition shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {loading ? "Processing..." :
                                (form.paymentMethod === 'BANK' && !form.paymentProof) ? "Please Upload Slip First" : "Place Order"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
