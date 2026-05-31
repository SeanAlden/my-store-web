"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Link from "next/link";

export default function UserLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Simpan token untuk frontend pengguna publik
        localStorage.setItem("user_token", data.access_token);
        localStorage.setItem("user_data", JSON.stringify(data.user));

        Swal.fire({
          icon: "success",
          title: "Login Berhasil",
          showConfirmButton: false,
          timer: 1500,
        });

        router.push("/"); // Redirect ke beranda publik
      } else {
        Swal.fire("Login Gagal", data.message, "error");
      }
    } catch (error) {
      Swal.fire("Error", "Gagal terhubung ke server", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="max-w-md w-full p-8 border border-gray-100 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-2">Masuk</h1>
        <p className="text-gray-500 text-center mb-8 text-sm">Selamat datang kembali di Gycora.</p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full bg-gray-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors">
            Masuk
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Belum punya akun? <Link href="/register" className="text-gycora font-semibold hover:underline">Daftar sekarang</Link>
        </p>
      </div>
    </div>
  );
}