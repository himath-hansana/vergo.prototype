"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CartProvider, useCart } from "@/context/CartContext";

// Wrapper component to provide Context
export default function HomeWrapper() {
    return (
        <CartProvider>
            <Storefront />
        </CartProvider>
    )
}

type Product = {
    id: number;
    name: string;
    price: number;
    image_url: string;
    category: string;
};

function Storefront() {
    const [products, setProducts] = useState<Product[]>([]);
    const { addToCart, cart } = useCart();

    useEffect(() => {
        fetch("/api/products")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((e) => console.error(e));
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-black font-sans">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tighter uppercase">Vergo.wear</h1>
                    <div className="flex items-center gap-4">
                        <Link href="/checkout" className="relative group">
                            <span className="text-xl">🛍️</span>
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {cart.length}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-[50vh] bg-gray-100 dark:bg-zinc-900 flex items-center justify-center mb-12">
                <div className="text-center">
                    <h2 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter">New Season</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">Unified Commerce. Premium Quality.</p>
                    <button className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition">
                        Shop Now
                    </button>
                </div>
            </section>

            {/* Product Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <h3 className="text-2xl font-bold mb-8 uppercase">Latest Drops</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        // ... inside map ...
                        <Link href={`/product/${product.id}`} key={product.id} className="group cursor-pointer">
                            <div className="aspect-[3/4] bg-gray-200 dark:bg-zinc-800 rounded-lg mb-4 overflow-hidden relative">
                                {/* Placeholder for Product Image */}
                                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-zinc-800 dark:to-zinc-700 flex items-center justify-center text-gray-400 group-hover:scale-105 transition duration-500">
                                    <span className="text-4xl">👕</span>
                                </div>
                                <div className="absolute bottom-4 right-4 bg-white dark:bg-black text-black dark:text-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition duration-300">
                                    👀
                                </div>
                            </div>
                            <h4 className="font-bold text-lg">{product.name}</h4>
                            <p className="text-gray-500 dark:text-gray-400">LKR {product.price}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
