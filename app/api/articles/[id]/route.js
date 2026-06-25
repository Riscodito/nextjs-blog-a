import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    // WAJIB di-await untuk Next.js versi terbaru agar nilainya terbaca
    const { id } = await params; 

    if (!id) {
      return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
    }

    // Eksekusi hapus ke Supabase
    const { error } = await supabase.from("articles").delete().eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: "Artikel berhasil dihapus" });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}