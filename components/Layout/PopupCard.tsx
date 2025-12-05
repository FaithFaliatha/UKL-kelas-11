"use client";
import { useState } from "react";

interface PopupCardProps {
    title: string;
    description: string;
    imageUrl: string;
}

export default function PopupCard({ title, description, imageUrl }: PopupCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* --- 1. TAMPILAN KARTU (Thumbnail) --- */}
            <div
                onClick={() => setIsOpen(true)}
                className="bg-white rounded-2xl p-4 shadow-lg cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300 group"
            >
                <div className="h-48 w-full overflow-hidden rounded-xl mb-4 bg-gray-200">
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover group-hover:rotate-2 group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <h3 className="text-xl font-bold text-gray-800 text-center">{title}</h3>
                <p className="text-sm text-gray-500 text-center mt-2">Click to see details 🔍</p>
            </div>

            {/* --- 2. TAMPILAN POP UP (Modal) --- */}
            {isOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">

                    {/* Background Gelap (Overlay) */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsOpen(false)} // Klik luar untuk tutup
                    ></div>

                    {/* Kotak Konten Pop Up */}
                    <div className="bg-white rounded-3xl p-6 max-w-lg w-full relative z-10 shadow-2xl transform transition-all scale-100 animate-in fade-in zoom-in duration-300">

                        {/* Tombol Close (X) */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 bg-red-100 text-red-600 w-10 h-10 rounded-full flex items-center justify-center font-bold hover:bg-red-600 hover:text-white transition-colors"
                        >
                            ✕
                        </button>

                        {/* Isi Pop Up */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-full h-64 rounded-2xl overflow-hidden mb-6 shadow-md">
                                <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                            </div>

                            <h2 className="text-3xl font-extrabold text-slate-800 mb-4">{title}</h2>

                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <p className="text-slate-600 leading-relaxed text-justify">
                                    {description}
                                </p>
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors"
                            >
                                Close Description
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}