// src/Data/mockData.ts

// 1. DATA WRITER (Penulis Asli)
export interface Writer {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followers: number;
}

export const writers: Writer[] = [
 {
    id: "w1",
    name: "Andrea Hirata",
    // Gambar otomatis inisial "AH" dengan background random
    avatarUrl: "https://ui-avatars.com/api/?name=Andrea+Hirata&background=random&size=200",
    bio: "Novelis Indonesia yang terkenal dengan karya debutnya, Laskar Pelangi. Karya-karyanya banyak mengangkat tema pendidikan dan motivasi.",
    followers: 15400,
  },
  {
    id: "w2",
    name: "J.K. Rowling",
    avatarUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5d/J._K._Rowling_2010.jpg",
    bio: "Penulis Inggris yang terkenal di seluruh dunia sebagai pencipta seri Harry Potter. Bukunya telah terjual lebih dari 500 juta kopi.",
    followers: 890000,
  },
 {
    id: "w3",
    name: "Tere Liye",
    avatarUrl: "https://ui-avatars.com/api/?name=Tere+Liye&background=random&size=200",
    bio: "Penulis produktif Indonesia dengan puluhan novel best-seller. Dikenal dengan seri 'Bumi' dan novel-novel bertema keluarga serta romansa.",
    followers: 45000,
  },
  {
    id: "w4",
    name: "Raditya Dika",
    avatarUrl: "https://ui-avatars.com/api/?name=Raditya+Dika&background=random&size=200",
    bio: "Penulis, komedian, dan sutradara yang mempopulerkan genre komedi personal di Indonesia lewat buku 'Kambing Jantan'.",
    followers: 210000,
  },
];

// 2. DATA BUKU (Buku Asli)
export interface Book {
    id: number;
    title: string;
    author: string;
    coverUrl: string;
    synopsis: string; // Tambahan untuk Deskripsi di Pop Up
    totalPages: number; 
}

export const books: Book[] = [
    { 
      id: 1, 
      title: "Laskar Pelangi", 
      author: "Andrea Hirata", 
      coverUrl: "https://upload.wikimedia.org/wikipedia/id/8/8e/Laskar_pelangi_sampul.jpg", 
      synopsis: "Kisah perjuangan sepuluh anak Belitung, anggota Laskar Pelangi, dalam menempuh pendidikan di tengah keterbatasan fasilitas.",
      totalPages: 529 
    },
    { 
      id: 2, 
      title: "Harry Potter & The Sorcerer's Stone", 
      author: "J.K. Rowling", 
      coverUrl: "https://m.media-amazon.com/images/I/71-++hbbERL.jpg", 
      synopsis: "Harry Potter, seorang anak yatim piatu, mengetahui bahwa dia adalah penyihir pada ulang tahunnya yang ke-11 dan bersekolah di Hogwarts.",
      totalPages: 309 
    },
    { 
      id: 3, 
      title: "Bumi", 
      author: "Tere Liye", 
      // Ganti URL-nya dengan yang ini (Server Gramedia lebih stabil):
      coverUrl: "https://cdn.gramedia.com/uploads/items/9786020332956_Bumi-New-Cover.jpg", 
      synopsis: "Petualangan Raib, Seli, dan Ali ke dunia paralel. Novel fantasi remaja yang penuh dengan aksi dan teknologi canggih klan Bulan.",
      totalPages: 440 
    },
    { 
      id: 4, 
      title: "Atomic Habits", 
      author: "James Clear", 
      coverUrl: "https://m.media-amazon.com/images/I/81F90H7hnML.jpg", 
      synopsis: "Buku pengembangan diri yang mengajarkan cara membangun kebiasaan baik dan menghilangkan kebiasaan buruk melalui perubahan kecil.",
      totalPages: 320 
    },
];