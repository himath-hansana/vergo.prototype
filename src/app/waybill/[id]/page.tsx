"use client";

import { useSearchParams } from "next/navigation";

export default function WaybillPage({ params }: { params: { id: string } }) {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');

    return (
        <div className="min-h-screen bg-white p-8 font-mono border-t-8 border-orange-500">
            <div className="max-w-2xl mx-auto border-2 border-black p-8">
                <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">
                    <h1 className="text-4xl font-black italic">KOOMBIYO</h1>
                    <div className="text-right">
                        <p className="text-sm">Waybill Generator</p>
                        <p className="font-bold">{new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="text-center py-12">
                    <h2 className="text-6xl font-black mb-4 tracking-widest">{params.id}</h2>
                    <div className="h-24 bg-black w-3/4 mx-auto mb-4 flex items-center justify-center text-white">
                        ||| || ||| || |||| ||| || ||||
                    </div>
                    <p className="font-bold text-xl">ORDER REF: {orderId}</p>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t-2 border-black pt-8">
                    <div>
                        <p className="text-sm text-gray-500">FROM:</p>
                        <p className="font-bold">VERGO.WEAR WAREHOUSE</p>
                        <p>123 Logistics Lane</p>
                        <p>Colombo 03</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500">SERVICE:</p>
                        <p className="font-bold text-xl">NEXT DAY EXPRESS</p>
                        <p className="mt-2 text-sm">Weight: 0.5 KG</p>
                    </div>
                </div>

                <div className="mt-12 text-center no-print">
                    <button onClick={() => window.print()} className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800">
                        🖨️ PRINT LABEL
                    </button>
                    <p className="mt-4">
                        <a href="/employee/fulfillment" className="text-blue-600 underline">Back to Portal</a>
                    </p>
                </div>
            </div>
        </div>
    )
}
