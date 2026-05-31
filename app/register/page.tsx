"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";

export default function UserRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: "", // Ditambahkan untuk validasi di sisi client
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Validasi Sisi Client
    if (formData.password.length < 8) {
      Swal.fire("Peringatan", "Password minimal harus 8 karakter.", "warning");
      return;
    }
    
    if (formData.password !== formData.password_confirmation) {
      Swal.fire("Peringatan", "Konfirmasi password tidak cocok.", "warning");
      return;
    }

    setLoading(true);

    try {
      // 2. Kirim ke Golang API
      const res = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          password: formData.password,
        }),
      });

      // Golang API mengembalikan error sebagai plain text atau JSON dengan "message",
      // kita harus menanganinya dengan hati-hati.
      const contentType = res.headers.get("content-type");
      let errorMessage = "Gagal melakukan registrasi.";

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Registrasi Berhasil!",
          text: "Silakan login menggunakan akun baru Anda.",
          confirmButtonColor: "#059669",
        }).then(() => {
          router.push("/login"); // Redirect ke halaman login setelah sukses
        });
      } else {
        // Tangani pesan error dari Golang (misal: "Email sudah terdaftar")
        if (contentType && contentType.indexOf("application/json") !== -1) {
          const errorData = await res.json();
          errorMessage = errorData.message || errorMessage;
        } else {
          errorMessage = await res.text(); 
        }
        Swal.fire("Registrasi Gagal", errorMessage, "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Gagal terhubung ke server backend.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="max-w-md w-full p-8 border border-gray-100 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-2">Daftar Akun</h1>
        <p className="text-gray-500 text-center mb-8 text-sm">Bergabunglah dengan Gycora hari ini.</p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Depan</label>
              <input
                type="text"
                name="first_name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
                value={formData.first_name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Belakang</label>
              <input
                type="text"
                name="last_name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
                value={formData.last_name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              minLength={8}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
            <input
              type="password"
              name="password_confirmation"
              required
              minLength={8}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
              value={formData.password_confirmation}
              onChange={handleChange}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gycora text-white font-bold py-3 px-4 rounded-lg hover:bg-gycora-dark transition-colors disabled:opacity-70 mt-4"
          >
            {loading ? "Memproses..." : "Daftar Sekarang"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Sudah punya akun? <Link href="/login" className="text-gycora font-semibold hover:underline">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}