"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, BookOpen } from "lucide-react";

type BookStock = {
    id: number;
    title: string;
    author: string;
    category: string;
    stock: number;
    coverUrl: string;
};

export default function InventoryPage() {
    // --- STATE ---
    const [newBooks, setNewBooks] = useState<BookStock[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    // Form State
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [stock, setStock] = useState(10);

    // --- 1. LOAD DATA (INIT) ---
    useEffect(() => {
        // A. Ambil data
        const savedData = localStorage.getItem("new-books-data");

        // B. Masukkan ke state
        if (savedData) {
            setNewBooks(JSON.parse(savedData));
        }

        // C. Buka Pintu (Mounted) - TERAKHIR
        setIsMounted(true);

        // Matikan warning dependency array agar tidak rewel
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- 2. SAVE DATA (AUTO) ---
    useEffect(() => {
        // Hanya simpan jika sudah mounted
        if (isMounted) {
            localStorage.setItem("new-books-data", JSON.stringify(newBooks));

            // Trigger event storage agar halaman lain (Reading Book) update otomatis
            window.dispatchEvent(new Event("storage"));
        }
    }, [newBooks, isMounted]);

    // --- HANDLER TAMBAH ---
    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !author) return alert("Isi judul dan penulis!");

        const book: BookStock = {
            id: Date.now(),
            title: title,
            author: author,
            category: "Umum",
            stock: stock,
            coverUrl: `https://ui-avatars.com/api/?name=${title.replace(" ", "+")}&background=random&size=200`
        };

        setNewBooks([book, ...newBooks]); // Tambah ke atas
        setTitle("");
        setAuthor("");
        setStock(10);
    };

    // --- HANDLER HAPUS ---
    const handleDelete = (id: number) => {
        if (confirm("Hapus buku ini?")) {
            setNewBooks(newBooks.filter(b => b.id !== id));
        }
    };

    // Prevent Hydration Error
    if (!isMounted) return null;

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans text-slate-800">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
                <BookOpen className="text-blue-600" /> Inventory (Admin)
            </h1>

            {/* FORM INPUT */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border mb-8">
                <h3 className="font-bold mb-4 flex gap-2"><Plus className="text-blue-500" /> Input Buku Baru</h3>
                <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 items-end">
                    <input value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="Judul Buku..." />
                    <input value={author} onChange={e => setAuthor(e.target.value)} className="w-full border p-2 rounded-lg" placeholder="Nama Penulis..." />
                    <input type="number" value={stock} onChange={e => setStock(parseInt(e.target.value))} className="w-32 border p-2 rounded-lg text-center" />
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold">Simpan</button>
                </form>
            </div>

            {/* LIST BUKU */}
            <h3 className="font-bold mb-4">Buku Tambahan (Tersimpan di LocalStorage):</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {newBooks.map(book => (
                    <div key={book.id} className="bg-white p-4 rounded-xl border shadow-sm relative group">
                        <button onClick={() => handleDelete(book.id)} className="absolute top-2 right-2 p-2 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition">
                            <Trash2 size={16} />
                        </button>
                        <img src={book.coverUrl} alt={book.title} className="w-full h-32 object-cover rounded-lg mb-2" />
                        <h4 className="font-bold truncate">{book.title}</h4>
                        <p className="text-xs text-gray-500">{book.author}</p>
                        <div className="mt-2 text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded inline-block">
                            Stok: {book.stock}
                        </div>
                    </div>
                ))}
                {newBooks.length === 0 && <p className="text-gray-400 text-sm italic col-span-4 text-center py-8">Belum ada buku baru yang ditambahkan.</p>}
            </div>
        </div>
    );
}