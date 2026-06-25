"use client"; // Wajib untuk Skenario A

import { useEffect, useState } from "react";
import ArticleCard from "@/components/ArticleCard";

export default function BlogListCSR() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Memanggil API internal untuk mengambil SEMUA artikel (20 data)
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal mengambil data artikel:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500 font-medium animate-pulse">
        Memuat semua daftar artikel...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Bagian Judul Halaman */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Semua Artikel
        </h1>
        <p className="text-gray-500 mt-1 font-medium">
          Tersedia <span className="text-blue-600 font-bold">{articles.length}</span> artikel di database
        </p>
      </div>

      {/* Grid Semua Artikel (20 Artikel) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((item) => (
          <ArticleCard key={item.id} article={item} />
        ))}
      </div>
    </div>
  );
}