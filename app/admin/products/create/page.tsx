/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function AddProduct() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    category_id: "",
    sku: "",
    name: "",
    slug: "",
    price: "",
    stock: "0",
    description: "",
    benefits: "",
  });

  useEffect(() => {
    // Ambil kategori untuk Dropdown
    fetch("http://localhost:8080/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data || []))
      .catch((err) => console.error("Gagal mengambil kategori:", err));
  }, []);

  const [imageFile, setImageFile] = useState<File | null>(null);

  //   const handleSubmit = async (e: React.FormEvent) => {
  //     e.preventDefault();

  //     // Konversi string ke tipe data yang benar untuk Golang
  //     const payload = {
  //         ...formData,
  //         category_id: parseInt(formData.category_id),
  //         price: parseFloat(formData.price),
  //         stock: parseInt(formData.stock)
  //     };

  //     try {
  //       const res = await fetch("http://localhost:8080/api/products", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(payload)
  //       });

  //       if (res.ok) {
  //         Swal.fire({
  //           icon: 'success',
  //           title: 'Berhasil!',
  //           text: 'Produk baru berhasil ditambahkan.',
  //           showConfirmButton: false,
  //           timer: 1500
  //         });
  //         router.push("/admin/products"); // Redirect kembali ke tabel
  //       } else {
  //         throw new Error("Gagal menyimpan produk");
  //       }
  //     } catch (error) {
  //       Swal.fire('Error!', 'Terjadi kesalahan saat menambahkan produk.', 'error');
  //     }
  //   };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("category_id", formData.category_id);
    data.append("sku", formData.sku);
    data.append("name", formData.name);
    data.append("slug", formData.slug);
    data.append("price", formData.price);
    data.append("stock", formData.stock);
    data.append("description", formData.description);
    data.append("benefits", formData.benefits);
    if (imageFile) data.append("image", imageFile);

    const res = await fetch("http://localhost:8080/api/products", {
      method: "POST",
      body: data, // Jangan set Header Content-Type, biarkan browser otomatis
    });

    if (res.ok) {
      Swal.fire("Berhasil!", "Produk ditambahkan.", "success");
      router.push("/admin/products");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        {/* Header Form */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.push("/admin/products")}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition"
            title="Kembali"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Tambah Produk Baru
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Tambahkan item baru ke dalam katalog Gycora.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Kategori Produk
              </label>
              <select
                required
                value={formData.category_id}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
                onChange={(e) =>
                  setFormData({ ...formData, category_id: e.target.value })
                }
              >
                <option value="" disabled>
                  Pilih Kategori...
                </option>
                {categories.map((c: any) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                SKU (Stock Keeping Unit)
              </label>
              <input
                type="text"
                required
                placeholder="Misal: SHP-01"
                value={formData.sku}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all uppercase"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    sku: e.target.value.toUpperCase(),
                  })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nama Produk
            </label>
            <input
              type="text"
              required
              placeholder="Misal: Gycora Revitalizing Shampoo"
              value={formData.name}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
              onChange={(e) => {
                const name = e.target.value;
                const slug = name
                  .toLowerCase()
                  .replace(/ /g, "-")
                  .replace(/[^\w-]+/g, "");
                setFormData({ ...formData, name, slug });
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Harga (Rp)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500">
                  Rp
                </span>
                <input
                  type="number"
                  required
                  placeholder="0"
                  value={formData.price}
                  className="w-full pl-10 p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Stok Awal
              </label>
              <input
                type="number"
                required
                value={formData.stock}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all"
                onChange={(e) =>
                  setFormData({ ...formData, stock: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-6 pt-4 border-t border-gray-100">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Foto Produk
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Deskripsi Produk
              </label>
              <textarea
                rows={4}
                value={formData.description}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all resize-none"
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Jelaskan detail produk ini..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Manfaat (Benefits)
              </label>
              <textarea
                rows={3}
                value={formData.benefits}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gycora focus:ring-1 focus:ring-gycora transition-all resize-none"
                onChange={(e) =>
                  setFormData({ ...formData, benefits: e.target.value })
                }
                placeholder="Misal: Mencegah kerontokan, Melembutkan rambut..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 flex justify-end gap-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => router.push("/admin/products")}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-medium text-white bg-gycora rounded-lg hover:bg-gycora-dark shadow-sm transition-colors"
            >
              Simpan Produk
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
