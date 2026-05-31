/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";

interface Product {
  id: number;
  category_name: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  image_url: string; // Tambahkan ini
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/products");
      const data = await res.json();
      setProducts(data || []);
    } catch (error) {
      console.error("Gagal load produk:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: 'Yakin menghapus produk ini?',
      text: "Data akan hilang permanen!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Ya, Hapus'
    });

    if (result.isConfirmed) {
      await fetch(`http://localhost:8080/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
      Swal.fire('Terhapus!', 'Produk telah dihapus.', 'success');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">Katalog Produk</h1>
        <Link 
          href="/admin/products/create" 
          className="bg-gycora text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gycora-dark transition-all shadow-md"
        >
          + Tambah Produk
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Produk</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">SKU</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Kategori</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase">Harga</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase text-center">Stok</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">No Image</div>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{p.name}</span>
                </td>
                <td className="p-4 text-sm text-gray-600 font-mono">{p.sku}</td>
                <td className="p-4">
                   <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gycora-light text-gycora-dark border border-gycora/10">
                    {p.category_name}
                  </span>
                </td>
                <td className="p-4 text-sm font-bold text-gray-900">
                  Rp {p.price.toLocaleString('id-ID')}
                </td>
                <td className="p-4 text-center">
                  <span className={`text-sm font-bold ${p.stock < 10 ? 'text-red-500' : 'text-gray-700'}`}>
                    {p.stock}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <Link href={`/admin/products/${p.id}`} className="text-gray-400 hover:text-gycora text-sm font-medium">Detail</Link>
                  <Link href={`/admin/products/${p.id}/edit`} className="text-blue-500 hover:text-blue-700 text-sm font-medium">Edit</Link>
                  <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}