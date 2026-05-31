"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";

export default function EditProduct() {
  const router = useRouter();
  const params = useParams();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  
  const [formData, setFormData] = useState({
    category_id: "",
    sku: "",
    name: "",
    slug: "",
    price: "",
    stock: "",
    description: "",
    benefits: "",
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        // 1. Ambil daftar kategori
        const catRes = await fetch("http://localhost:8080/api/categories");
        const catData = await catRes.json();
        setCategories(catData || []);

        // 2. Ambil data produk
        const prodRes = await fetch(`http://localhost:8080/api/products/${params.id}`);
        if (!prodRes.ok) throw new Error("Produk tidak ditemukan");
        const prodData = await prodRes.json();

        setFormData({
          category_id: prodData.category_id.toString(),
          sku: prodData.sku,
          name: prodData.name,
          slug: prodData.slug,
          price: prodData.price.toString(),
          stock: prodData.stock.toString(),
          description: prodData.description || "",
          benefits: prodData.benefits || "",
        });
        
        // Set Preview Gambar Lama
        if (prodData.image_url) setPreview(prodData.image_url);

      } catch (error) {
        Swal.fire("Error!", "Gagal memuat data produk.", "error");
        router.push("/admin/products");
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, [params.id, router]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file)); // Buat preview gambar baru
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // GUNAKAN FORMDATA (MULTIPART) BUKAN JSON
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

    try {
      const res = await fetch(`http://localhost:8080/api/products/${params.id}`, {
        method: "PUT",
        body: data, // Langsung kirim FormData
      });

      if (res.ok) {
        Swal.fire({ icon: "success", title: "Berhasil!", text: "Produk diperbarui.", timer: 1500, showConfirmButton: false });
        router.push("/admin/products");
      } else {
        throw new Error("Gagal menyimpan");
      }
    } catch (error) {
      Swal.fire("Error!", "Gagal memperbarui produk.", "error");
    }
  };

  if (loading) return <div className="p-20 text-center animate-pulse text-gycora font-bold">Memuat data...</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-8 text-gray-900">
          <button onClick={() => router.push("/admin/products")} className="p-2 hover:bg-gray-50 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <h1 className="text-2xl font-bold">Edit Produk</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Preview & Upload Gambar */}
          <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <div className="w-24 h-24 bg-white rounded-lg border overflow-hidden flex-shrink-0">
              {preview ? <img src={preview} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-300">No Image</div>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Ganti Foto Produk</label>
              <input type="file" accept="image/*" onChange={handleImageChange} className="text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gycora-light file:text-gycora-dark hover:file:bg-gycora/20" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Kategori</label>
              <select required value={formData.category_id} className="w-full p-2.5 bg-gray-50 border rounded-lg outline-none focus:ring-1 focus:ring-gycora" onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}>
                {categories.map((c: any) => (<option key={c.id} value={c.id}>{c.name}</option>))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">SKU</label>
              <input type="text" required value={formData.sku} className="w-full p-2.5 bg-gray-50 border rounded-lg uppercase" onChange={(e) => setFormData({ ...formData, sku: e.target.value.toUpperCase() })} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Produk</label>
            <input type="text" required value={formData.name} className="w-full p-2.5 bg-gray-50 border rounded-lg" onChange={(e) => {
              const name = e.target.value;
              const slug = name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
              setFormData({ ...formData, name, slug });
            }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Harga (Rp)</label>
              <input type="number" required value={formData.price} className="w-full p-2.5 bg-gray-50 border rounded-lg" onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Stok</label>
              <input type="number" required value={formData.stock} className="w-full p-2.5 bg-gray-50 border rounded-lg" onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Deskripsi</label>
              <textarea rows={4} value={formData.description} className="w-full p-3 bg-gray-50 border rounded-lg resize-none" onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Manfaat</label>
              <textarea rows={3} value={formData.benefits} className="w-full p-3 bg-gray-50 border rounded-lg resize-none" onChange={(e) => setFormData({ ...formData, benefits: e.target.value })} />
            </div>
          </div>

          <div className="pt-6 flex justify-end gap-3 border-t">
            <button type="button" onClick={() => router.push("/admin/products")} className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border rounded-lg hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-6 py-2.5 text-sm font-medium text-white bg-gycora rounded-lg hover:bg-gycora-dark shadow-sm">Simpan Perubahan</button>
          </div>
        </form>
      </div>
    </div>
  );
}