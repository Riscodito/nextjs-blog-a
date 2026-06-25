"use client"; // Wajib untuk Skenario A

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function BlogDetailCSR() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    fetch(`/api/articles?slug=${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Artikel tidak ditemukan");
        return res.json();
      })
      .then((data) => {
        setArticle(data.article);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="text-center py-24 text-gray-500 font-medium animate-pulse">
        Sedang memuat konten artikel...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-24 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Artikel Tidak Ditemukan</h2>
        <button 
          onClick={() => router.push("/blog")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Kembali ke Daftar Blog
        </button>
      </div>
    );
  }

  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <article className="max-w-3xl mx-auto space-y-6">
      {/* Tombol Kembali */}
      <Link href="/blog" className="text-sm font-semibold text-blue-600 hover:underline inline-block mb-2">
        ← Kembali ke Semua Artikel
      </Link>

      {/* Header Artikel */}
      <div className="space-y-3">
        {/* PERUBAHAN DI SINI: Badge Kategori di dalam artikel sekarang bisa diklik */}
        <Link 
          href={`/kategori/${article.category.toLowerCase()}`}
          className="inline-block bg-blue-100 hover:bg-blue-200 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors capitalize"
        >
          {article.category}
        </Link>
        
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
          {article.title}
        </h1>
        <p className="text-sm text-gray-400">
          Diterbitkan pada <time className="font-medium text-gray-600">{formatTanggal(article.created_at)}</time>
        </p>
      </div>

      {/* Cover Image */}
      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
        <img 
          src={article.cover_image} 
          alt={article.title} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Konten Utama Artikel */}
      <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed text-base md:text-lg pt-4 border-t border-gray-100">
        <p className="mb-4 font-medium text-gray-900">{article.excerpt}</p>
        <p className="whitespace-pre-line">{article.content}</p>
      </div>
    </article>
  );
}