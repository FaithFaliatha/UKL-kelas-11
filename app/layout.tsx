import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Layout/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SMK Telkom Malang Digital Library",
  description: "UKL Frontend Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Background kembali ke putih/abu-abu muda yang bersih */}
      <body className={`${inter.className} bg-gray-50 text-slate-800`}>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <Sidebar />
          
          {/* Main Content dengan margin kiri yang pas */}
          <main className="flex-1 pl-24 md:pl-72 pr-8 py-8 transition-all duration-300">
             {children}
          </main>
        </div>
      </body>
    </html>
  );
}