import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Riset Load Time - Skenario A",
  description: "Menggunakan Client-Side Rendering murni",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        {/* Navbar akan selalu nempel di atas */}
        <Navbar />
        
        {/* Konten halaman (page.js) akan dirender di dalam tag main ini */}
        <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
          {children}
        </main>
        
        {/* Footer akan selalu nempel di bawah */}
        <Footer />
      </body>
    </html>
  );
}