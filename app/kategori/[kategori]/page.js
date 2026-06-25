"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";

export default function CategoryPageCSR() {
  const params = useParams();
  const kategori = params.kategori;

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!kategori) return;

    // Memanggil API Route kita dengan filter parameter kategori
    fetch(`/api/articles?category=${kategori}`)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [kategori]);

  if (loading) {
    return <div className="text-center py-12 text-gray-500 animate-pulse">Memuat artikel kategori {kategori}...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight capitalize">
          Kategori: {kategori}
        </h1>
        <p className="text-gray-500 mt-1">
          Menampilkan <span className="text-blue-600 font-bold">{articles.length}</span> artikel
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12 text-gray-400">Tidak ada artikel di kategori ini.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((item) => (
            <ArticleCard key={item.id} article={item} />
          ))}
        </div>
      )}
    </div>
  );
}