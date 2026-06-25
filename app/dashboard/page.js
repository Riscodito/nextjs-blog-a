"use client";

import { useEffect, useState } from "react";

export default function DashboardCSR() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pesan, setPesan] = useState("");

  // State untuk Form Input Artikel Baru
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("teknologi");
  const [coverImage, setCoverImage] = useState("https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    muatArtikel();
  }, []);

  const muatArtikel = () => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  };

  // Otomatis membuat slug ketika judul diketik
  const handleTitleChange = (e) => {
    const judul = e.target.value;
    setTitle(judul);
    const slugTeks = judul
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .replace(/\s+/g, "-");
    setSlug(slugTeks);
  };

  // Fungsi menyimpan artikel baru (Aksi Form)
  const handleSimpan = async (e) => {
    e.preventDefault();
    
    const artikelBaru = {
      title,
      slug,
      category,
      cover_image: coverImage,
      excerpt,
      content
    };

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(artikelBaru)
      });

      if (res.ok) {
        setPesan("Artikel baru berhasil diterbitkan!");
        // Reset isi Form input
        setTitle(""); setSlug(""); setExcerpt(""); setContent("");
        
        // Memuat ulang data tabel agar artikel baru langsung muncul di atas
        muatArtikel();
        setTimeout(() => setPesan(""), 3000);
      } else {
        const errData = await res.json();
        alert(`Gagal menyimpan: ${errData.error}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleHapus = async (id, judul) => {
    const konfirmasi = confirm(`Apakah Anda yakin menghapus: "${judul}"?`);
    if (!konfirmasi) return;

    try {
      const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPesan("Artikel berhasil dihapus!");
        setArticles(articles.filter((item) => item.id !== id));
        setTimeout(() => setPesan(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-500 animate-pulse">Memuat data dashboard...</div>;
  }

  return (
    <div className="space-y-10">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard Admin</h1>
        <p className="text-gray-500 mt-1">Kelola data penelitian artikel Skenario A (CSR)</p>
      </div>

      {pesan && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl shadow-sm text-sm font-medium">
          {pesan}
        </div>
      )}

      {/* TUNTUTAN CHECKLIST: FORM TULIS ARTIKEL BARU */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Tulis Artikel Baru</h2>
        <form onSubmit={handleSimpan} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Judul Artikel</label>
            <input type="text" value={title} onChange={handleTitleChange} required className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-blue-600 bg-gray-50" placeholder="Contoh: Belajar Next.js v16" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Slug URL (Otomatis)</label>
            <input type="text" value={slug} readOnly className="w-full border border-gray-200 p-2.5 rounded-xl text-sm bg-gray-100 font-mono text-gray-600 focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Kategori</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-blue-600 bg-gray-50 capitalize">
              <option value="teknologi">Teknologi</option>
              <option value="programming">Programming</option>
              <option value="tutorial">Tutorial</option>
              <option value="pengalaman">Pengalaman</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">URL Cover Image</label>
            <input type="text" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} required className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-blue-600 bg-gray-50" />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Ringkasan Eksperimen (Excerpt)</label>
            <input type="text" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-blue-600 bg-gray-50" placeholder="Tulis ringkasan pendek artikel di sini..." />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Konten Lengkap (Minimal 400 Kata untuk Riset)</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={5} className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-blue-600 bg-gray-50" placeholder="Ketik atau paste isi artikel lengkap di sini..."></textarea>
          </div>
          <div className="md:col-span-2 pt-2">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow transition w-full md:w-auto">
              Terbitkan Artikel →
            </button>
          </div>
        </form>
      </div>

      {/* TABEL DAFTAR KELOLA ARTIKEL */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Daftar Isi Artikel ({articles.length})</h2>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Judul Artikel</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700 font-medium">
                {articles.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-400 font-mono">{item.id}</td>
                    <td className="px-6 py-4 text-gray-900 max-w-xs md:max-w-md truncate">{item.title}</td>
                    <td className="px-6 py-4">
                      <span className="bg-gray-100 text-gray-800 text-xs px-2.5 py-1 rounded-md capitalize font-semibold">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => handleHapus(item.id, item.title)} className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-1.5 rounded-lg transition text-xs">
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}