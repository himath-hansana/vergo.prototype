"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    image_url: string;
    category: string;
};

export default function ProductPage({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    useEffect(() => {
        fetch(`/api/products/${params.id}`)
            .then(res => res.json())
            .then(data => {
                if (data.error) throw new Error(data.error);
                setProduct(data);
                setLoading(false);
            })
            .catch(e => setLoading(false));
    }, [params.id]);

    function handleAddToCart() {
        if (!product) return;
        addToCart({
            ...product,
            size: "M", // Default for now, should be selector
            color: "Generic",
            quantity: qty,
            image_url: product.image_url
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    }

    if (loading) return <div className="min-h-screen flex items-center justify-center dark:bg-black dark:text-white">Loading...</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center dark:bg-black dark:text-white">Product not found</div>;

    return (
        <div className="min-h-screen bg-white dark:bg-black font-sans text-gray-900 dark:text-white pb-20">
            {/* Navbar (Simplified) */}
            <nav className="p-4 border-b dark:border-zinc-800 flex justify-between items-center sticky top-0 bg-white/80 dark:bg-black/80 backdrop-blur z-10">
                <Link href="/" className="font-bold text-xl uppercase">Vergo.wear</Link>
                <Link href="/checkout" className="text-xl">🛍️</Link>
            </nav>

            <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Section */}
                <div className="aspect-[3/4] bg-gray-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-6xl shadow-sm">
                    {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                        <span>👕</span>
                    )}
                </div>

                {/* Details Section */}
                <div className="flex flex-col justify-center space-y-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-2">{product.name}</h1>
                        <p className="text-2xl font-medium text-gray-500 dark:text-gray-400">LKR {product.price}</p>
                    </div>

                    <div className="border-t border-b border-gray-100 dark:border-zinc-800 py-6 space-y-4">
                        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                            {product.description || "Premium quality apparel designed for the modern lifestyle. Durable, comfortable, and stylish."}
                        </p>
                    </div>

                    {/* Controls */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-sm uppercase">Quantity</span>
                            <div className="flex items-center border border-gray-300 dark:border-zinc-700 rounded-lg">
                                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800">−</button>
                                <span className="px-4 font-bold">{qty}</span>
                                <button onClick={() => setQty(qty + 1)} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800">+</button>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className={`w-full py-4 text-lg font-bold uppercase tracking-wide rounded-full transition-all duration-300 ${added
                                    ? "bg-green-600 text-white scale-105"
                                    : "bg-black dark:bg-white text-white dark:text-black hover:scale-[1.02]"
                                }`}
                        >
                            {added ? "Added to Cart ✓" : "Add to Cart"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
