"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true); // State untuk buka/tutup

  const menuItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Reading Book", path: "/Reading-book", icon: "📖" },
    { name: "Writer", path: "/writers", icon: "✍️" },
    { name: "Bookshelf", path: "/Bookshelf", icon: "📚" },
    { name: "WritersList", path: "/WritersList", icon: "📝" },
  ];

  return (
    <aside
      className={`h-screen bg-slate-900 text-white fixed left-0 top-0 border-r border-slate-800 transition-all duration-300 z-50 ${
        isOpen ? "w-72" : "w-20"
      }`}
    >
      <div className="flex flex-col h-full p-4">
        {/* Header: Judul & Tombol Toggle */}
        <div className="flex items-center justify-between mb-10 mt-2">
          <h1 className={`font-bold text-2xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent transition-opacity duration-300 ${!isOpen && "hidden"}`}>
            MyLib
          </h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            {isOpen ? "◀" : "▶"}
          </button>
        </div>

        {/* Menu Navigasi */}
        <nav className="space-y-3 flex-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 translate-x-1"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <span
                  className={`font-medium text-lg whitespace-nowrap transition-all duration-300 ${
                    !isOpen ? "opacity-0 w-0 overflow-hidden" : "opacity-100"
                  }`}
                >
                  {item.name}
                </span>
                
                {/* Tooltip saat sidebar tertutup (supaya user tau ini menu apa) */}
                {!isOpen && (
                    <div className="absolute left-16 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 border border-slate-700 pointer-events-none">
                        {item.name}
                    </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className={`mt-auto pt-4 border-t border-slate-800 text-slate-500 text-sm text-center ${!isOpen && "hidden"}`}>
          © 2024 SMK Telkom
        </div>
      </div>
    </aside>
  );
}