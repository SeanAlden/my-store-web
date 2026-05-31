"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image"; // Opsional: Bisa gunakan img biasa jika belum setup next/image domains

interface Product {
  id: number;
  category_name: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  image_url: string;
}

export default function PublicCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/products");
        if (!res.ok) throw new Error("Gagal mengambil data produk");
        const data = await res.json();
        setProducts(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(angka);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gycora"></div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <div className="bg-pink-50 py-16 text-center border-b border-pink-100">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Koleksi Gycora</h1>
        <p className="mt-4 max-w-xl mx-auto text-gray-600">
          Temukan perawatan rambut premium yang dirancang khusus untuk Anda. Dari serum yang merevitalisasi hingga kondisioner yang melembapkan.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link 
              key={product.id} 
              href={`/products/${product.id}`}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gycora/20"
            >
              {/* Product Image Area */}
              <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">
                    Belum ada gambar
                  </div>
                )}
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                    {product.category_name}
                  </span>
                  {product.stock < 5 && product.stock > 0 && (
                    <span className="bg-red-500/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm animate-pulse">
                      Sisa {product.stock}!
                    </span>
                  )}
                  {product.stock === 0 && (
                     <span className="bg-gray-900/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                      Habis
                    </span>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-gycora transition-colors line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4 font-mono">{product.sku}</p>
                <div className="mt-auto">
                  <p className="text-xl font-extrabold text-gycora">
                    {formatRupiah(product.price)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 && !loading && (
          <div className="text-center py-20">
            <h3 className="text-xl font-bold text-gray-700">Belum ada produk</h3>
            <p className="text-gray-500 mt-2">Katalog kami sedang diperbarui, silakan periksa kembali nanti.</p>
          </div>
        )}
      </div>
    </div>
  );
}