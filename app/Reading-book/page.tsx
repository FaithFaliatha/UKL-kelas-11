"use client";

import { useState, useEffect } from "react";
import BookCard from "@/components/Layout/BookCard";

// --- SOLUSI: PINDAHKAN DATA STATIS KE LUAR KOMPONEN ---
// Dengan ditaruh di sini, variabel ini dianggap KONSTAN (tetap) selamanya.
// React tidak akan menganggap ini sebagai perubahan state.
const STATIC_BOOKS = [
  {
    id: 1,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    coverUrl: "https://ui-avatars.com/api/?name=Laskar+Pelangi&background=0D8ABC&color=fff&size=400",
    synopsis: "Kisah perjuangan anak-anak Belitung mengejar mimpi.",
    totalPages: 529
  },
  {
    id: 2,
    title: "Harry Potter",
    author: "J.K. Rowling",
    coverUrl: "https://ui-avatars.com/api/?name=Harry+Potter&background=6D28D9&color=fff&size=400",
    synopsis: "Petualangan penyihir muda di Hogwarts.",
    totalPages: 350
  },
  {
    id: 3,
    title: "Bumi",
    author: "Tere Liye",
    coverUrl: "https://ui-avatars.com/api/?name=Bumi&background=059669&color=fff&size=400",
    synopsis: "Petualangan ke dunia paralel klan Bulan.",
    totalPages: 440
  },
  {
    id: 4,
    title: "Atomic Habits",
    author: "James Clear",
    coverUrl: "https://ui-avatars.com/api/?name=Atomic+Habits&background=DC2626&color=fff&size=400",
    synopsis: "Cara membangun kebiasaan baik.",
    totalPages: 320
  },
];

export default function ReadingBookPage() {
  // State dimulai langsung dengan STATIC_BOOKS
  const [allBooks, setAllBooks] = useState(STATIC_BOOKS);
  const [isMounted, setIsMounted] = useState(false);

  // LOAD BUKU BARU DARI LOCALSTORAGE & GABUNGKAN
  useEffect(() => {
    // Ambil data
    const savedNewBooks = localStorage.getItem("new-books-data");

    if (savedNewBooks) {
      const parsedNewBooks = JSON.parse(savedNewBooks);
      
      // Gabungkan: Static (Konstan) + Baru (Storage)
      setAllBooks([...STATIC_BOOKS, ...parsedNewBooks]);
    }

    // Set mounted true terakhir
    setIsMounted(true);
    
    // Matikan warning karena kita hanya ingin ini jalan sekali saat mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-white">Reading List 📚</h1>
        <p className="text-grey-100">
          Koleksi buku kamu. Buku baru yang ditambah di Inventory akan muncul di sini.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {allBooks.map((book, index) => (
          // Tambahkan index sebagai key cadangan jika id duplikat (untuk keamanan)
          <BookCard key={book.id || index} book={book} />
        ))}
      </div>
    </div>
  );
}