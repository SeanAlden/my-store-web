/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ContactUs() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Cek apakah user sudah login
    const storedUser = localStorage.getItem("user_data");
    if (!storedUser) {
      Swal.fire({
        icon: "info",
        title: "Login Diperlukan",
        text: "Silakan login terlebih dahulu untuk mengirim pesan ke layanan pelanggan kami.",
      }).then(() => {
        router.push("/login");
      });
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    const token = localStorage.getItem("user_token");

    try {
      const res = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ description })
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Terkirim!",
          text: data.message,
          confirmButtonColor: "#059669"
        });
        setDescription(""); // Kosongkan form setelah sukses
      } else {
        throw new Error(data.message || "Gagal mengirim pesan");
      }
    } catch (error: any) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null; // Mencegah kedipan UI saat mengecek localStorage

  return (
    <div className="bg-gray-50 min-h-screen py-16 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Get in Touch</h1>
          <p className="text-gray-600 text-lg">Punya pertanyaan seputar produk, pesanan, atau kolaborasi? Tim Gycora siap membantu Anda.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col lg:flex-row animate-fade-in-up">
          
          {/* Kolom Kiri: Informasi Kontak Perusahaan */}
          <div className="lg:w-1/3 bg-gradient-to-br from-gycora to-gycora-dark p-10 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-emerald-50 mb-8 leading-relaxed">
                Isi formulir di samping dan tim Customer Care kami akan merespons dalam waktu 1x24 jam kerja.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-emerald-200 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <div>
                    <p className="font-semibold text-emerald-100 text-sm">Email</p>
                    <p className="font-medium">cs@gycora.essence.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-emerald-200 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <div>
                    <p className="font-semibold text-emerald-100 text-sm">Phone</p>
                    <p className="font-medium">+62 895-1799-9768</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-emerald-200 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <div>
                    <p className="font-semibold text-emerald-100 text-sm">Office</p>
                    <p className="font-medium">Surabaya, East Java<br/>Indonesia</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Dekorasi Bulatan */}
            <div className="relative mt-12">
              <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-white opacity-10 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Kolom Kanan: Form Contact */}
          <div className="lg:w-2/3 p-10 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Kolom Nama (Read Only) */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                  <div className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium">
                    {user.first_name} {user.last_name}
                  </div>
                </div>

                {/* Kolom Email (Read Only) */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <div className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium truncate">
                    {user.email}
                  </div>
                </div>
              </div>

              {/* Kolom Nomor Telepon (Read Only) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nomor Telepon</label>
                <div className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium">
                  {user.phone ? user.phone : <span className="text-gray-400 italic">Nomor telepon belum diatur di profil</span>}
                </div>
              </div>

              {/* Kolom Pesan (Bisa Diedit) */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Detail Pesan</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="Jelaskan kendala atau pertanyaan Anda secara detail di sini..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gycora outline-none resize-none transition-shadow"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`px-8 py-3.5 rounded-full font-bold text-white shadow-lg transition-all ${
                    isSubmitting ? "bg-emerald-400 cursor-not-allowed" : "bg-gycora hover:bg-gycora-dark hover:-translate-y-0.5"
                  }`}
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}