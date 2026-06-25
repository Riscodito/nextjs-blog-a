import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-6xl h-16 flex items-center justify-between">
        {/* Logo / Nama Blog */}
        <Link href="/" className="font-bold text-xl text-blue-600 tracking-tight">
          BlogResearch <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">CSR</span>
        </Link>
        
        {/* Menu Navigasi */}
        <div className="flex gap-6 font-medium text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition">Beranda</Link>
          <Link href="/blog" className="hover:text-blue-600 transition">Artikel</Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}