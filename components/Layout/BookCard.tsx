"use client";
import { useState } from "react";
import { X } from "lucide-react";

// Tipe data yang diterima BookCard
interface Book {
  id: number;
  title: string;
  author: string;
  coverUrl: string;
  synopsis?: string; // Optional
  totalPages?: number; // Optional
}

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pagesRead, setPagesRead] = useState(0);
  
  // Default total halaman jika tidak ada dari inventory
  const totalPages = book.totalPages || 300; 
  const synopsis = book.synopsis || "Deskripsi buku belum tersedia untuk buku baru ini.";

  const handleAddProgress = () => {
    if (pagesRead < totalPages) {
      setPagesRead(Math.min(pagesRead + 10, totalPages));
    }
  };

  const progressPercentage = (pagesRead / totalPages) * 100;

  return (
    <>
      {/* KARTU DEPAN */}
      <div 
        onClick={() => setIsOpen(true)}
        className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all cursor-pointer border border-slate-100 flex flex-col h-full"
      >
        <div className="h-48 w-full bg-slate-100 rounded-xl mb-3 overflow-hidden">
            <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover"/>
        </div>
        <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1 truncate">{book.title}</h3>
        <p className="text-sm text-slate-500 mb-3">{book.author}</p>
        
        {/* Progress Mini */}
        <div className="mt-auto">
            <div className="w-full bg-gray-200 rounded-full h-1.5 mb-1">
                <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <p className="text-xs text-right text-blue-600 font-bold">{Math.round(progressPercentage)}%</p>
        </div>
      </div>

      {/* POP UP (MODAL) */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
            <div className="bg-white rounded-3xl p-6 w-full max-w-lg relative z-10 shadow-2xl animate-in zoom-in duration-200">
                <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-red-100 hover:text-red-500 transition-colors">
                    <X className="w-5 h-5"/>
                </button>

                <div className="flex gap-5 mb-6">
                    <img src={book.coverUrl} className="w-28 h-40 object-cover rounded-xl shadow-md"/>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-1">{book.title}</h2>
                        <p className="text-blue-600 font-medium mb-3">{book.author}</p>
                        <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded border">{synopsis}</p>
                    </div>
                </div>

                {/* Fitur Progress Bar (Syarat Ujian) */}
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                        <span>Progress Membaca</span>
                        <span>{pagesRead} / {totalPages} Halaman</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
                        <div className="h-3 rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                    <button onClick={handleAddProgress} className="w-full py-2 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-700 transition-colors">
                        + Baca 10 Halaman
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
}