"use client";
import { useState } from "react";
import Link from "next/link";
import { Writer } from "@/Data/mockData";

interface WriterCardProps {
  writer: Writer;
}

export default function WriterCard({ writer }: WriterCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false); // State Wajib Ujian

  return (
    <>
      {/* 1. KARTU DEPAN */}
      <div 
        onClick={() => setIsOpen(true)}
        className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex items-center gap-4 border border-white/60"
      >
        <img 
            src={writer.avatarUrl} 
            alt={writer.name} 
            className="w-16 h-16 rounded-full object-cover border-2 border-blue-200"
        />
        <div>
            <h3 className="font-bold text-lg text-slate-800">{writer.name}</h3>
            <p className="text-sm text-slate-500">{(writer.followers/1000).toFixed(1)}k Followers</p>
        </div>
        {/* Indikator Follow Kecil */}
        <div className={`ml-auto w-3 h-3 rounded-full ${isFollowing ? 'bg-green-500' : 'bg-gray-300'}`}></div>
      </div>

      {/* 2. POP UP (Modal Detail + Fitur Follow) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>

             <div className="bg-white rounded-3xl p-8 w-full max-w-md relative z-10 shadow-2xl text-center animate-in zoom-in duration-300">
                <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-xl font-bold"
                >✕</button>

                <img 
                    src={writer.avatarUrl} 
                    alt={writer.name} 
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100 shadow-md"
                />
                
                <h2 className="text-2xl font-bold text-slate-800">{writer.name}</h2>
                <p className="text-blue-500 font-medium mb-6">Professional Writer</p>
                
                <div className="bg-gray-50 p-4 rounded-xl mb-6 text-sm text-gray-600 italic border border-gray-100">
                    {writer.bio}
                </div>

                {/* === FITUR WAJIB: FOLLOW BUTTON === */}
                <div className="flex gap-3 justify-center">
                    <button 
                        onClick={() => setIsFollowing(!isFollowing)}
                        className={`flex-1 py-3 rounded-full font-bold transition-all shadow-md ${
                            isFollowing 
                            ? "bg-gray-200 text-slate-800 border border-gray-300"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                    >
                        {isFollowing ? "Unfollow" : "Follow Now"}
                    </button>
                    
                    {/* Tombol ke halaman detail statis (syarat router ID) */}
                    <Link 
                        href={`/writers/${writer.id}`}
                        className="px-4 py-3 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 font-bold border border-slate-200"
                    >
                        Profile ➔
                    </Link>
                </div>
             </div>
        </div>
      )}
    </>
  );
}