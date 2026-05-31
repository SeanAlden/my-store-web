// "use client";

// import { useState, useEffect } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";

// interface Product {
//   id: number;
//   category_id: number;
//   category_name: string;
//   sku: string;
//   name: string;
//   slug: string;
//   description: string;
//   benefits: string;
//   price: number;
//   stock: number;
//   image_url: string;
// }

// export default function ProductDetailPage() {
//   const params = useParams();
//   const router = useRouter();
//   const [product, setProduct] = useState<Product | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [quantity, setQuantity] = useState(1);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await fetch(`http://localhost:8080/api/products/${params.id}`);
//         if (!res.ok) throw new Error("Produk tidak ditemukan");
//         const data = await res.json();
//         setProduct(data);
//       } catch (error) {
//         console.error(error);
//         router.push("/products"); // Lempar kembali ke katalog jika error
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [params.id, router]);

//   const formatRupiah = (angka: number) => {
//     return new Intl.NumberFormat('id-ID', {
//       style: 'currency',
//       currency: 'IDR',
//       minimumFractionDigits: 0,
//     }).format(angka);
//   };

//   const handleAddToCart = () => {
//     // TODO: Implementasi logika keranjang di Fase 2
//     alert(`Ditambahkan ke keranjang: ${product?.name} (Qty: ${quantity})`);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-white">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gycora"></div>
//       </div>
//     );
//   }

//   if (!product) return null;

//   const isOutOfStock = product.stock <= 0;

//   return (
//     <div className="bg-white min-h-screen py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Breadcrumb Navigation */}
//         <nav className="flex text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
//           <ol className="inline-flex items-center space-x-2">
//             <li><Link href="/" className="hover:text-gycora transition-colors">Beranda</Link></li>
//             <li><span className="mx-2">/</span></li>
//             <li><Link href="/products" className="hover:text-gycora transition-colors">Katalog</Link></li>
//             <li><span className="mx-2">/</span></li>
//             <li className="text-gray-900 font-medium" aria-current="page">{product.name}</li>
//           </ol>
//         </nav>

//         <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          
//           {/* Image Section */}
//           <div className="relative bg-gray-50 rounded-3xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5] mb-10 lg:mb-0 border border-gray-100">
//             {product.image_url ? (
//               <img 
//                 src={product.image_url} 
//                 alt={product.name} 
//                 className="w-full h-full object-cover object-center"
//               />
//             ) : (
//               <div className="w-full h-full flex items-center justify-center text-gray-400">
//                 Gambar tidak tersedia
//               </div>
//             )}
            
//             {/* Overlay Category Badge */}
//             <div className="absolute top-6 left-6">
//               <span className="bg-white/90 backdrop-blur-md text-gray-900 text-sm font-bold px-4 py-2 rounded-full shadow-sm">
//                 {product.category_name}
//               </span>
//             </div>
//           </div>

//           {/* Product Details Section */}
//           <div className="flex flex-col justify-center">
//             <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-2">
//               {product.name}
//             </h1>
//             <p className="text-gray-500 font-mono mb-8">SKU: {product.sku}</p>
            
//             <div className="mb-8">
//               <p className="text-4xl font-extrabold text-gycora">
//                 {formatRupiah(product.price)}
//               </p>
//             </div>

//             {/* Add to Cart / Actions */}
//             <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-10">
//               <div className="flex items-center gap-4 mb-4">
//                 <span className="text-sm font-semibold text-gray-700">Status Ketersediaan:</span>
//                 {isOutOfStock ? (
//                   <span className="text-sm font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">Stok Habis</span>
//                 ) : (
//                   <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Tersedia ({product.stock} Unit)</span>
//                 )}
//               </div>

//               <div className="flex flex-col sm:flex-row gap-4">
//                 {/* Quantity Selector */}
//                 <div className="flex items-center justify-between border border-gray-300 rounded-xl bg-white w-full sm:w-32 h-14">
//                   <button 
//                     onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                     disabled={isOutOfStock}
//                     className="w-10 h-full flex items-center justify-center text-gray-600 hover:text-gycora hover:bg-gray-50 rounded-l-xl transition-colors disabled:opacity-50"
//                   >
//                     -
//                   </button>
//                   <span className="font-bold text-gray-900">{quantity}</span>
//                   <button 
//                     onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
//                     disabled={isOutOfStock}
//                     className="w-10 h-full flex items-center justify-center text-gray-600 hover:text-gycora hover:bg-gray-50 rounded-r-xl transition-colors disabled:opacity-50"
//                   >
//                     +
//                   </button>
//                 </div>
                
//                 {/* Add to Cart Button */}
//                 <button 
//                   onClick={handleAddToCart}
//                   disabled={isOutOfStock}
//                   className={`flex-1 h-14 rounded-xl text-lg font-bold transition-all ${
//                     isOutOfStock 
//                       ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
//                       : 'bg-gycora text-white hover:bg-gycora-dark shadow-[0_4px_14px_0_rgba(5,150,105,0.39)] hover:shadow-[0_6px_20px_rgba(5,150,105,0.23)] hover:-translate-y-0.5'
//                   }`}
//                 >
//                   {isOutOfStock ? 'Tidak Tersedia' : 'Tambah ke Keranjang'}
//                 </button>
//               </div>
//             </div>

//             {/* Description & Benefits */}
//             <div className="space-y-8">
//               <div>
//                 <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
//                   Tentang Produk Ini
//                 </h3>
//                 <div className="prose prose-sm sm:prose text-gray-600 max-w-none whitespace-pre-wrap leading-relaxed">
//                   {product.description || "Tidak ada deskripsi tersedia untuk produk ini."}
//                 </div>
//               </div>

//               {product.benefits && (
//                 <div>
//                   <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
//                     Manfaat Utama
//                   </h3>
//                   <div className="bg-pink-50/50 p-5 rounded-2xl border border-pink-100">
//                     <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
//                       {product.benefits}
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import { useCart } from "@/context/CartContext"; // <-- IMPORT CONTEXT

// ... (Interface Product tetap sama)
interface Product {
  id: number;
  category_id: number;
  category_name: string;
  sku: string;
  name: string;
  slug: string;
  description: string;
  benefits: string;
  price: number;
  stock: number;
  image_url: string;
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false); // State untuk mencegah klik dobel
  
  // Ambil fungsi dari Context
  const { fetchCart, setIsCartOpen } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/products/${params.id}`);
        if (!res.ok) throw new Error("Produk tidak ditemukan");
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        router.push("/products");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [params.id, router]);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const handleAddToCart = async () => {
    // 1. Cek Login
    const token = localStorage.getItem("user_token");
    if (!token) {
      Swal.fire({
        title: "Login Diperlukan",
        text: "Silakan masuk ke akun Anda untuk mulai berbelanja.",
        icon: "info",
        confirmButtonColor: "#059669",
        confirmButtonText: "Ke Halaman Login"
      }).then(() => router.push("/login"));
      return;
    }

    setIsAdding(true);

    try {
      // 2. Hit API Golang
      const res = await fetch("http://localhost:8080/api/carts", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({
          product_id: product?.id,
          quantity: quantity
        })
      });

      const data = await res.json();

      if (res.ok) {
        // 3. ANIMASI GAMBAR TERBANG 🚀
        const startEl = document.getElementById("product-image");
        const endEl = document.getElementById("cart-icon"); // ID ini ada di Header.tsx
        
        if (startEl && endEl && product?.image_url) {
          const startRect = startEl.getBoundingClientRect();
          const endRect = endEl.getBoundingClientRect();
          
          const flyingImg = document.createElement("img");
          flyingImg.src = product.image_url;
          flyingImg.style.position = "fixed";
          flyingImg.style.top = `${startRect.top}px`;
          flyingImg.style.left = `${startRect.left}px`;
          flyingImg.style.width = `${startRect.width}px`;
          flyingImg.style.height = `${startRect.height}px`;
          flyingImg.style.borderRadius = "10%";
          flyingImg.style.zIndex = "9999";
          flyingImg.style.transition = "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)"; // Kurva melengkung keren
          document.body.appendChild(flyingImg);

          // Pemicu transisi CSS
          requestAnimationFrame(() => {
            flyingImg.style.top = `${endRect.top + 10}px`;
            flyingImg.style.left = `${endRect.left + 10}px`;
            flyingImg.style.width = "20px";
            flyingImg.style.height = "20px";
            flyingImg.style.opacity = "0.2";
            flyingImg.style.borderRadius = "50%";
          });

          // Hapus gambar setelah sampai, update state, dan buka keranjang
          setTimeout(() => {
            flyingImg.remove();
            fetchCart(); // Minta Golang untuk mengirim data terbaru
            setIsCartOpen(true); // Buka panel dari kanan
          }, 800);
        } else {
           // Fallback jika tidak ada gambar
           fetchCart();
           setIsCartOpen(true);
        }
      } else {
        Swal.fire("Gagal", data.message || "Stok tidak mencukupi", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Gagal terhubung ke server", "error");
    } finally {
      setIsAdding(false);
    }
  };

  // ... (Sisa render JSX di bawah ini SAMA PERSIS seperti sebelumnya, hanya tambahkan id="product-image" pada gambar)
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gycora"></div></div>;
  if (!product) return null;
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb ... */}

        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          
          {/* Image Section - DITAMBAHKAN ID "product-image" */}
          <div className="relative bg-gray-50 rounded-3xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5] mb-10 lg:mb-0 border border-gray-100">
            {product.image_url ? (
              <img 
                id="product-image" 
                src={product.image_url} 
                alt={product.name} 
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div id="product-image" className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                No Image
              </div>
            )}
            
            {/* Category Badge */}
            <div className="absolute top-6 left-6">
              <span className="bg-white/90 backdrop-blur-md text-gray-900 text-sm font-bold px-4 py-2 rounded-full shadow-sm">
                {product.category_name}
              </span>
            </div>
          </div>

          {/* Product Details Section ... */}
          <div className="flex flex-col justify-center">
             <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-2">{product.name}</h1>
             <p className="text-gray-500 font-mono mb-8">SKU: {product.sku}</p>
             <div className="mb-8"><p className="text-4xl font-extrabold text-gycora">{formatRupiah(product.price)}</p></div>

             <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-10">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-semibold text-gray-700">Status Ketersediaan:</span>
                  {isOutOfStock ? (
                    <span className="text-sm font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">Stok Habis</span>
                  ) : (
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Tersedia ({product.stock} Unit)</span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center justify-between border border-gray-300 rounded-xl bg-white w-full sm:w-32 h-14">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={isOutOfStock} className="w-10 h-full flex items-center justify-center text-gray-600 hover:text-gycora hover:bg-gray-50 rounded-l-xl transition-colors disabled:opacity-50">-</button>
                    <span className="font-bold text-gray-900">{quantity}</span>
                    <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={isOutOfStock} className="w-10 h-full flex items-center justify-center text-gray-600 hover:text-gycora hover:bg-gray-50 rounded-r-xl transition-colors disabled:opacity-50">+</button>
                  </div>
                  
                  {/* TOMBOL ADD TO CART YANG DIUBAH */}
                  <button 
                    onClick={handleAddToCart}
                    disabled={isOutOfStock || isAdding}
                    className={`flex-1 h-14 rounded-xl text-lg font-bold transition-all ${
                      isOutOfStock 
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                        : 'bg-gycora text-white hover:bg-gycora-dark shadow-[0_4px_14px_0_rgba(5,150,105,0.39)] hover:shadow-[0_6px_20px_rgba(5,150,105,0.23)] hover:-translate-y-0.5'
                    }`}
                  >
                    {isAdding ? "Menambahkan..." : (isOutOfStock ? 'Tidak Tersedia' : 'Tambah ke Keranjang')}
                  </button>
                </div>
             </div>

             {/* Description & Benefits */}
             <div className="space-y-8">
                <div><h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">Tentang Produk Ini</h3><div className="prose prose-sm sm:prose text-gray-600 max-w-none whitespace-pre-wrap leading-relaxed">{product.description}</div></div>
                {product.benefits && (<div><h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">Manfaat Utama</h3><div className="bg-pink-50/50 p-5 rounded-2xl border border-pink-100"><p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{product.benefits}</p></div></div>)}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}