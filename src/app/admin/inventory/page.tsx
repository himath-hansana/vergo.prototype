"use client";

import { useState, useEffect } from "react";

// Types
type Product = { id: number; name: string };
type User = { id: number; name: string; role: string };
type InventoryItem = {
    id: number;
    product_id: number;
    size: string;
    color: string;
    stock_quantity: number;
    owner?: { name: string; role: string };
    product?: { name: string };
};

export default function InventoryPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [employees, setEmployees] = useState<User[]>([]);
    const [inventory, setInventory] = useState<InventoryItem[]>([]);

    // Form States
    const [intakeForm, setIntakeForm] = useState({ productId: "", size: "M", color: "Black", quantity: 10 });
    const [distributeForm, setDistributeForm] = useState({ inventoryId: "", targetEmployeeId: "", quantity: 5 });

    // Load Data
    useEffect(() => {
        // Ideally we have API endpoints for products and users. 
        // For now, I'll fetch inventory. 
        // I need to add endpoints for listing products/employees or just fetch them here?
        // Let's assume we can fetch inventory. 
        // For Products/Employees, I'll Mock them or add endpoints quickly.
        // Making a quick assumption: GET /api/inventory/meta returns products/employees
        // OR I just hardcode for Sprint demo if endpoints missing.
        // Let's implement fetch logic with basic mocking where APIs are missing to keep moving.

        fetchInventory();
    }, []);

    async function fetchInventory() {
        try {
            const res = await fetch("/api/inventory");
            if (res.ok) {
                const data = await res.json();
                setInventory(data);
            }
        } catch (e) {
            console.error(e);
        }
    }

    async function handleIntake(e: React.FormEvent) {
        e.preventDefault();
        try {
            const res = await fetch("/api/inventory", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...intakeForm, adminId: 1 }), // Hardcoded Admin ID 1 for now
            });
            if (res.ok) {
                alert("Stock Added!");
                fetchInventory();
            } else {
                alert("Failed to add stock");
            }
        } catch (e) { console.error(e); }
    }

    async function handleDistribute(e: React.FormEvent) {
        e.preventDefault();
        try {
            const res = await fetch("/api/inventory/distribute", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...distributeForm, adminId: 1 }),
            });
            if (res.ok) {
                alert("Stock Distributed!");
                fetchInventory();
            } else {
                const err = await res.json();
                alert("Failed: " + err.error);
            }
        } catch (e) { console.error(e); }
    }

    // Filter Admin Stock for Distribution
    const adminStock = inventory.filter(i => i.owner?.role === 'admin');

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold dark:text-white">Inventory Management</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Card 1: New Stock Intake */}
                <div className="p-6 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
                    <h3 className="text-xl font-semibold mb-4 dark:text-white">📥 Stock Intake (Admin)</h3>
                    <form onSubmit={handleIntake} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Product ID (Manual)</label>
                            <input
                                type="number"
                                className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                value={intakeForm.productId}
                                onChange={e => setIntakeForm({ ...intakeForm, productId: e.target.value })}
                                placeholder="1 (Vergo T-Shirt)"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Size</label>
                                <select
                                    className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                    value={intakeForm.size}
                                    onChange={e => setIntakeForm({ ...intakeForm, size: e.target.value })}
                                >
                                    {["XS", "S", "M", "L", "XL"].map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Color</label>
                                <input
                                    type="text"
                                    className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                    value={intakeForm.color}
                                    onChange={e => setIntakeForm({ ...intakeForm, color: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Quantity</label>
                            <input
                                type="number"
                                className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                value={intakeForm.quantity}
                                onChange={e => setIntakeForm({ ...intakeForm, quantity: parseInt(e.target.value) })}
                            />
                        </div>
                        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                            Add to Admin Stock
                        </button>
                    </form>
                </div>

                {/* Card 2: Distribute to Employee */}
                <div className="p-6 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
                    <h3 className="text-xl font-semibold mb-4 dark:text-white">🚚 Distribute Stock</h3>
                    <form onSubmit={handleDistribute} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Select Source Stock (Admin Only)</label>
                            <select
                                className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                value={distributeForm.inventoryId}
                                onChange={e => setDistributeForm({ ...distributeForm, inventoryId: e.target.value })}
                            >
                                <option value="">Select Inventory Item...</option>
                                {adminStock.map(item => (
                                    <option key={item.id} value={item.id}>
                                        #{item.id} - {item.product?.name} ({item.size}/{item.color}) - Qty: {item.stock_quantity}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Target Employee ID</label>
                            <input
                                type="number"
                                className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                placeholder="2 (John Logistics)"
                                value={distributeForm.targetEmployeeId}
                                onChange={e => setDistributeForm({ ...distributeForm, targetEmployeeId: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 dark:text-gray-300">Quantity to Transfer</label>
                            <input
                                type="number"
                                className="w-full p-2 rounded border dark:bg-zinc-900 dark:border-zinc-600 dark:text-white"
                                value={distributeForm.quantity}
                                onChange={e => setDistributeForm({ ...distributeForm, quantity: parseInt(e.target.value) })}
                            />
                        </div>
                        <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">
                            Transfer to Employee
                        </button>
                    </form>
                </div>
            </div>

            {/* Table: Full Inventory View */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
                    <h3 className="text-xl font-semibold dark:text-white">📦 Full Inventory Status</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-zinc-700/50 text-gray-500 dark:text-gray-400 font-medium">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Product</th>
                                <th className="p-4">Size/Color</th>
                                <th className="p-4">Stock</th>
                                <th className="p-4">Owner (Location)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-zinc-700">
                            {inventory.map(item => (
                                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-zinc-700/30">
                                    <td className="p-4 dark:text-gray-300">#{item.id}</td>
                                    <td className="p-4 font-medium dark:text-white">{item.product?.name || item.product_id}</td>
                                    <td className="p-4 dark:text-gray-300"><span className="px-2 py-1 bg-gray-100 dark:bg-zinc-700 rounded text-xs">{item.size}</span> {item.color}</td>
                                    <td className="p-4 font-bold dark:text-white">{item.stock_quantity}</td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.owner?.role === 'admin'
                                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
                                                : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                                            }`}>
                                            {item.owner?.name || `User #${item.owner_id}`}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {inventory.length === 0 && (
                                <tr><td colSpan={5} className="p-8 text-center text-gray-500">No inventory found. Add stock above.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
