"use client";

import { useState, useEffect } from "react";
import { BookOpen, Plus, Trash2, X } from "lucide-react";

// --- 1. CONFIG: KUNCI HARUS SAMA DENGAN HALAMAN PUBLIC ---
const STORAGE_KEY = "writers-list-data"; // <--- SUDAH DISAMAKAN

// Data awal
const DEFAULT_AUTHORS = [
    { id: 1, name: "Andrea Hirata", bio: "Penulis novel Laskar Pelangi.", initials: "AH", photoUrl: "bg-cyan-600" },
    { id: 2, name: "J.K. Rowling", bio: "Pencipta dunia sihir Harry Potter.", initials: "JR", photoUrl: "bg-purple-600" },
    { id: 3, name: "Tere Liye", bio: "Penulis produktif best-seller.", initials: "TL", photoUrl: "bg-teal-600" },
    { id: 4, name: "James Clear", bio: "Penulis buku Atomic Habits.", initials: "JC", photoUrl: "bg-red-600" }
];

type Author = {
    id: number;
    name: string;
    bio: string;
    initials: string;
    photoUrl: string; // Ubah 'color' jadi 'photoUrl' biar sama dengan Public
};

export default function WritersListPage() {
    // --- STATE MANAGEMENT ---
    const [writers, setWriters] = useState<Author[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    // State Form
    const [newName, setNewName] = useState("");
    const [newBio, setNewBio] = useState("");
    const [showForm, setShowForm] = useState(true);

    // --- LOGIKA LOAD DATA (INIT) ---
    useEffect(() => {
        const savedData = localStorage.getItem(STORAGE_KEY);
        
        // Gunakan logic prioritas: Ada data simpanan? Pakai. Gak ada? Pakai Default.
        if (savedData) {
            setWriters(JSON.parse(savedData));
        } else {
            setWriters(DEFAULT_AUTHORS);
        }

        setIsMounted(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- LOGIKA SIMPAN DATA (AUTO SAVE + SINYAL) ---
    useEffect(() => {
        if (isMounted) {
            // 1. Simpan ke harddisk browser
            localStorage.setItem(STORAGE_KEY, JSON.stringify(writers));
            
            // 2. KIRIM SINYAL KE HALAMAN SEBELAH (PENTING!)
            // Tanpa baris ini, halaman Public tidak akan refresh otomatis
            window.dispatchEvent(new Event("storage"));
        }
    }, [writers, isMounted]);

    // --- FUNGSI TAMBAH ---
    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName) return;

        const initials = newName.substring(0, 2).toUpperCase();
        const colors = ["bg-blue-500", "bg-pink-500", "bg-orange-500", "bg-indigo-500", "bg-lime-600"];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const newWriter = {
            id: Date.now(),
            name: newName,
            bio: newBio || "Penulis baru.",
            initials,
            photoUrl: randomColor // Pakai nama 'photoUrl'
        };

        setWriters([newWriter, ...writers]); 
        setNewName("");
        setNewBio("");
        setShowForm(false);
    };

    // --- FUNGSI HAPUS ---
    const handleDelete = (id: number) => {
        if (confirm("Yakin hapus penulis ini?")) {
            const updatedList = writers.filter(w => w.id !== id);
            setWriters(updatedList);
        }
    };

    // --- FUNGSI RESET ---
    const handleReset = () => {
        if (confirm("Reset kembali ke 4 penulis awal?")) {
            setWriters(DEFAULT_AUTHORS);
        }
    };

    if (!isMounted) return null;

    return (
        <div className="min-h-screen bg-[#121212] p-8 font-sans text-white">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <BookOpen className="text-blue-500" /> Writers List (Admin)
                    </h1>
                    <p className="text-gray-400 text-sm">Kelola daftar penulis favoritmu.</p>
                </div>

                <div className="flex gap-2">
                    <button onClick={handleReset} className="text-xs text-gray-500 hover:text-white underline">
                        Reset Default
                    </button>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition"
                    >
                        {showForm ? <X size={18} /> : <Plus size={18} />}
                        {showForm ? "Batal" : "Tambah Penulis"}
                    </button>
                </div>
            </div>

            {/* FORM INPUT */}
            {showForm && (
                <div className="bg-[#1E1E1E] p-6 rounded-xl border border-gray-700 mb-8 animate-in fade-in slide-in-from-top-4">
                    <h3 className="font-bold mb-4 text-gray-200">Input Penulis Baru</h3>
                    <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 items-end">
                        <input
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                            placeholder="Nama Penulis (contoh: Andra)"
                            className="bg-[#2C2C2C] border border-gray-600 text-white p-2 rounded-lg w-full md:w-1/3 focus:outline-none focus:border-blue-500 capitalize"
                        />
                        <input
                            value={newBio}
                            onChange={e => setNewBio(e.target.value)}
                            placeholder="Deskripsi singkat..."
                            className="bg-[#2C2C2C] border border-gray-600 text-white p-2 rounded-lg w-full md:w-1/2 focus:outline-none focus:border-blue-500"
                        />
                        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold w-full md:w-auto">
                            Simpan
                        </button>
                    </form>
                </div>
            )}

            {/* DAFTAR PENULIS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {writers.map((writer) => (
                    <div key={writer.id} className="bg-white p-4 rounded-xl shadow-lg text-slate-800 relative group transition hover:-translate-y-1 hover:shadow-xl">

                        {/* Tombol Hapus */}
                        <button
                            onClick={() => handleDelete(writer.id)}
                            className="absolute top-2 right-2 bg-red-100 text-red-600 p-2 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-red-200 z-10"
                            title="Hapus Penulis"
                        >
                            <Trash2 size={16} />
                        </button>

                        {/* Kotak Inisial */}
                        <div className={`w-full aspect-video ${writer.photoUrl} rounded-lg flex items-center justify-center mb-4`}>
                            <span className="text-5xl font-bold text-white drop-shadow-md">
                                {writer.initials}
                            </span>
                        </div>

                        {/* Info */}
                        <div className="flex flex-col">
                            <h3 className="font-bold text-lg truncate">{writer.name}</h3>
                            <p className="text-sm text-gray-500 line-clamp-2">{writer.bio}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pesan jika kosong */}
            {writers.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-gray-700 rounded-xl mt-4">
                    <p className="text-gray-500 mb-2">Semua penulis telah dihapus.</p>
                </div>
            )}
        </div>
    );
}