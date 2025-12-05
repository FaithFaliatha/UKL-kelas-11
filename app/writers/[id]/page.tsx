import { writers } from "@/Data/mockData"; // Pastikan path Data benar (D besar)
import Link from "next/link";

interface PageProps {
    params: { id: string }
}

export default function WriterDetailPage({ params }: PageProps) {
  // 1. Cari data berdasarkan ID
  const writer = writers.find((w) => w.id === params.id);

  // === BAGIAN INI YANG KAMU KURANG ===
  // 2. Cek dulu: Kalau writer TIDAK KETEMU, berhenti di sini.
  if (!writer) {
    return (
        <div className="text-center mt-10">
            <h1 className="text-2xl font-bold text-red-500">Writer not found!</h1>
            <Link href="/writers" className="text-blue-500 underline">Back to list</Link>
        </div>
    );
  }
  // ====================================

  // 3. Kalau lolos dari if di atas, TypeScript tahu writer PASTI ADA.
  // Jadi writer.bio tidak akan error lagi.
  return (
    <div className="max-w-2xl mx-auto mt-10">
       <Link href="/writers" className="text-blue-500 mb-4 inline-block hover:underline">
         &larr; Back to Writers
       </Link>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
        <img 
            src={writer.avatarUrl} 
            alt={writer.name} 
            className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-gray-100"
        />
        
        <h1 className="text-3xl font-bold mb-2">{writer.name}</h1>
        <p className="text-gray-500 mb-6">{(writer.followers / 1000).toFixed(1)}k followers</p>
        
        <div className="bg-gray-50 p-6 rounded-lg text-left">
            <h3 className="font-bold text-gray-700 mb-2">Biography</h3>
            {/* Sekarang ini aman karena sudah dicek di atas */}
            <p className="text-gray-600 leading-relaxed italic">
                {writer.bio}
            </p>
        </div>
      </div>
    </div>
  );
}