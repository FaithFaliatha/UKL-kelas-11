// src/app/page.tsx

export default function Home() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      
      {/* 1. Header Judul (Sesuai Wireframe) */}
      <div className="border-b border-gray-300 pb-4 mb-8">
        <h1 className="text-3xl font-bold text-white">Home</h1>
      </div>

      {/* 2. Container Konten Utama (Box Putih) */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-center gap-10">
        
        {/* Bagian Kiri: Ilustrasi Gambar */}
        <div className="w-full md:w-1/2 flex justify-center bg-gray-50 rounded-lg p-6">
           {/* Gunakan img tag biasa agar mudah */}
           <img
             src="https://illustrations.popsy.co/gray/student-going-to-school.svg"
             alt="School Illustration"
             className="w-full max-h-72 object-contain"
           />
        </div>

        {/* Bagian Kanan: Teks Deskripsi */}
        <div className="w-full md:w-1/2 space-y-5">
          <h2 className="text-4xl font-extrabold text-gray-900">Digital Library</h2>
          
          <p className="text-gray-600 text-lg leading-relaxed text-justify">
            Selamat datang di Digital Library SMK Telkom Malang. 
            Platform ini didedikasikan untuk mendukung konsentrasi keahlian 
            <strong> Rekayasa Perangkat Lunak (RPL)</strong>. 
            Di sini siswa dapat melacak progres membaca buku teknis, mengeksplorasi 
            karya penulis teknologi ternama, dan meningkatkan literasi digital 
            untuk masa depan yang lebih baik.
          </p>

          <div className="pt-6 mt-4 border-t border-gray-100">
            <p className="font-bold text-xl text-gray-800">SMK Telkom Malang</p>
            <p className="text-sm text-gray-500">Moklet Digital Library Project</p>
          </div>
        </div>

      </div>
    </div>
  );
}