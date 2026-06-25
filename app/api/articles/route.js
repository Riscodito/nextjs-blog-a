import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

// Fungsi GET ini akan berjalan otomatis saat ada request ke URL: /api/articles
export async function GET(request) {
  // 1. Membaca parameter pembantu dari URL (jika ada)
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit");       // Contoh: /api/articles?limit=6
  const category = searchParams.get("category"); // Contoh: /api/articles?category=teknologi
  const slug = searchParams.get("slug");         // Contoh: /api/articles?slug=judul-artikel

  // 2. Menyiapkan query dasar ke tabel bernama "articles" di Supabase
  let query = supabase.from("articles").select("*").eq("published", true);

  // 3. JIKA browser meminta artikel spesifik berdasarkan "slug" (Halaman Detail)
  if (slug) {
    const { data: article, error } = await query.eq("slug", slug).single();
    
    if (error) {
      return NextResponse.json({ error: "Artikel tidak ditemukan" }, { status: 404 });
    }
    
    // Kita kirimkan satu artikel utuh
    return NextResponse.json({ article });
  }

  // 4. JIKA browser memfilter berdasarkan "category" (Halaman Kategori)
  if (category) {
    query = query.eq("category", category);
  }

  // 5. Urutkan artikel dari yang paling baru (created_at terbaru)
  query = query.order("created_at", { ascending: false });

  // 6. JIKA browser membatasi jumlah artikel (Halaman Utama hanya butuh 6)
  if (limit) {
    query = query.limit(parseInt(limit));
  }

  // 7. Eksekusi query ke Supabase
  const { data: articles, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // 8. Kirimkan daftar artikel ke browser dalam bentuk JSON
  return NextResponse.json(articles);
}

// Fungsi POST untuk menyimpan artikel baru dari form dashboard
export async function POST(request) {
  try {
    const body = await request.json();
    const { title, slug, content, excerpt, category, cover_image } = body;

    // Validasi sederhana
    if (!title || !slug || !content || !category) {
      return NextResponse.json({ error: "Data tidak lengkap" }, { status: 400 });
    }

    // Insert ke tabel articles di Supabase
    const { data, error } = await supabase
      .from("articles")
      .insert([
        { title, slug, content, excerpt, category, cover_image, published: true }
      ])
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: "Artikel berhasil disimpan", data });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}