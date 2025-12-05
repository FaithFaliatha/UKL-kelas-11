"use client";

import { useState, useEffect } from "react";
import { Users, X, Award, BookOpen } from "lucide-react";

// --- KONFIGURASI (WAJIB SAMA PERSIS DENGAN ADMIN) ---
const STORAGE_KEY = "writers-list-data"; 

// Data Default (Akan muncul jika belum ada data dari Admin)
const DEFAULT_AUTHORS = [
  { id: 1, name: "Andrea Hirata", bio: "Penulis novel Laskar Pelangi. Karyanya banyak mengangkat tema pendidikan dan budaya Melayu.", photoUrl: "bg-cyan-600", initials: "AH" },
  { id: 2, name: "J.K. Rowling", bio: "Pencipta dunia sihir Harry Potter. Salah satu penulis fantasi tersukses di dunia.", photoUrl: "bg-purple-600", initials: "JR" },
  { id: 3, name: "Tere Liye", bio: "Penulis produktif best-seller di Indonesia dengan puluhan novel dari berbagai genre.", photoUrl: "bg-teal-600", initials: "TL" },
  { id: 4, name: "James Clear", bio: "Penulis buku Atomic Habits, pakar dalam pembentukan kebiasaan dan pengembangan diri.", photoUrl: "bg-red-600", initials: "JC" }
];

type AuthorProfile = {
  id: number;
  name: string;
  bio: string;
  photoUrl: string;
  initials?: string;
};

export default function WritersPage() {
  const [writers, setWriters] = useState<AuthorProfile[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  
  // State untuk Pop Up (Menyimpan data penulis yang sedang diklik)
  const [selectedWriter, setSelectedWriter] = useState<AuthorProfile | null>(null);

  // --- 1. LOGIKA LOAD DATA (INIT) ---
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      // Tambahkan baris ini biar tidak merah:
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWriters(JSON.parse(savedData));
    } else {
      // Tambahkan baris ini juga:
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWriters(DEFAULT_AUTHORS);
    }

    // Dan di sini:
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-white p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-4xl font-extrabold mb-4 flex justify-center items-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
            <Users className="text-purple-600 w-10 h-10"/> Meet Our Writers
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
            Kenali para penulis hebat yang telah berkarya dan menginspirasi banyak orang melalui tulisan mereka.
        </p>
      </div>

      {/* GRID PENULIS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {writers.map((writer) => (
          <div 
            key={writer.id} 
            // Tambahkan onClick untuk membuka Pop Up
            onClick={() => setSelectedWriter(writer)}
            className="group relative bg-white border border-gray-100 rounded-3xl p-6 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-purple-100/50 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
          >
            
            {/* Foto / Avatar */}
            <div className={`w-20 h-20 mx-auto rounded-full ${writer.photoUrl} flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg ring-4 ring-white group-hover:scale-110 transition-transform duration-300`}>
                {writer.initials || writer.name.substring(0,2).toUpperCase()}
            </div>

            {/* Info Text */}
            <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-2 truncate">{writer.name}</h3>
                
                {/* Preview Bio (Singkat) */}
                <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2 h-10">
                    {writer.bio}
                </p>
                
                <button className="text-purple-600 text-sm font-semibold hover:text-purple-800 transition-colors flex items-center justify-center gap-1 mx-auto">
                    Lihat Detail <span className="text-lg">&rarr;</span>
                </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- BAGIAN MODAL POP UP --- */}
      {selectedWriter && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            
            {/* 1. Background Gelap (Klik untuk tutup) */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in"
                onClick={() => setSelectedWriter(null)}
            ></div>

            {/* 2. Kotak Konten Pop Up */}
            <div className="bg-white rounded-3xl w-full max-w-md relative z-10 shadow-2xl animate-in zoom-in duration-300 overflow-hidden">
                
                {/* Header Warna */}
                <div className={`h-24 w-full ${selectedWriter.photoUrl} relative`}>
                    <button 
                        onClick={() => setSelectedWriter(null)}
                        className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body Pop Up */}
                <div className="px-8 pb-8 text-center -mt-12">
                    {/* Avatar Besar */}
                    <div className={`w-24 h-24 mx-auto rounded-full ${selectedWriter.photoUrl} flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-md mb-4`}>
                        {selectedWriter.initials || selectedWriter.name.substring(0,2).toUpperCase()}
                    </div>

                    {/* Nama & Label */}
                    <h2 className="text-2xl font-bold text-slate-900 mb-1">{selectedWriter.name}</h2>
                    <div className="flex items-center justify-center gap-2 text-purple-600 font-medium text-sm mb-6">
                        <Award size={16} />
                        <span>Professional Writer</span>
                    </div>

                    {/* Keterangan Detail (Bio) */}
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 text-left">
                        <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                            <BookOpen size={16}/> Tentang Penulis:
                        </h4>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            {selectedWriter.bio}
                        </p>
                    </div>

                    <button 
                        onClick={() => setSelectedWriter(null)}
                        className="mt-6 w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-purple-600 transition-colors"
                    >
                        Tutup Profil
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* INFO JIKA KOSONG */}
      {writers.length === 0 && (
        <div className="text-center py-20 text-gray-400 border-2 border-dashed rounded-xl">
            <p>Belum ada data penulis yang tersedia.</p>
        </div>
      )}
    </div>
  );
}