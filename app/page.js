"use client"; // WAJIB untuk Skenario A agar berjalan di sisi Client/Browser

import { useEffect, useState } from "react";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";

export default function HomeCSR() {
  // 1. Membuat state untuk menyimpan daftar artikel dan status loading
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. useEffect akan berjalan SEKALI tepat setelah halaman pertama kali terbuka di browser
  useEffect(() => {
    // Mengambil hanya 6 artikel terbaru dari API Route yang kita buat kemarin
    fetch("/api/articles?limit=6")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data); // Simpan datanya ke state
        setLoading(false);  // Matikan indikator memuat
      })
      .catch((err) => {
        console.error("Gagal memuat data:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-12">
      {/* SECTION 1: Hero Section (Sambutan) */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-16 text-white text-center shadow-md">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
          Selamat Datang di Blog Research
        </h1>
        <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-base md:text-lg">
          Skenario A: Menguji kecepatan performa load-time web menggunakan metode 
          <span className="font-bold text-yellow-300"> Client-Side Rendering (CSR)</span>.
        </p>
        <Link 
          href="/blog" 
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl shadow hover:bg-blue-50 transition inline-block"
        >
          Lihat Semua Artikel
        </Link>
      </section>

      {/* SECTION 2: Grid Artikel Terbaru */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Artikel Terbaru</h2>
        
        {/* Kondisi saat data masih dalam proses download */}
        {loading ? (
          <div className="text-center py-12 text-gray-500 font-medium animate-pulse">
            Memuat artikel terbaru dari API...
          </div>
        ) : (
          /* Grid responsif: 1 kolom di HP, 2 di tablet, 3 di laptop */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}