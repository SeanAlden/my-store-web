/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";

// export default function Header() {
//   const router = useRouter();
//   const [isClient, setIsClient] = useState(false);
//   const [userData, setUserData] = useState<any>(null);

//   useEffect(() => {
//     setIsClient(true);
//     const token = localStorage.getItem("user_token");
//     const storedUser = localStorage.getItem("user_data");

//     if (token && storedUser) {
//       setUserData(JSON.parse(storedUser));
//     }
//   }, []);

//   const handleLogout = () => {
//     Swal.fire({
//       title: 'Keluar?',
//       text: "Anda akan keluar dari sesi ini.",
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#059669',
//       cancelButtonColor: '#d33',
//       confirmButtonText: 'Ya, Keluar'
//     }).then((result) => {
//       if (result.isConfirmed) {
//         localStorage.removeItem("user_token");
//         localStorage.removeItem("user_data");
//         setUserData(null);
//         router.push("/login");
//         Swal.fire({
//           title: 'Berhasil Keluar',
//           icon: 'success',
//           timer: 1500,
//           showConfirmButton: false
//         });
//       }
//     });
//   };

//   if (!isClient) return <header className="h-32 bg-white border-b border-gray-200"></header>;

//   return (
//     <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
//       {/* Top Bar (Search, Logo, Icons) */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

//         {/* Left: Search */}
//         <div className="flex-1 flex items-center">
//           <button className="text-gray-600 hover:text-gycora transition-colors flex items-center gap-2">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
//             <span className="hidden sm:inline text-gray-500 font-medium">Search...</span>
//           </button>
//         </div>

//         {/* Center: Logo */}
//         <div className="flex-shrink-0 flex items-center justify-center cursor-pointer" onClick={() => router.push("/")}>
//           <span className="text-4xl font-extrabold text-gycora tracking-tighter italic">Gycora<span className="text-xs align-top super">®</span></span>
//         </div>

//         {/* Right: User Actions (Auth / Cart) */}
//         <div className="flex-1 flex items-center justify-end gap-5">
//           {userData ? (
//             <div className="flex items-center gap-4">
//                <span className="text-sm font-semibold text-gray-800 hidden md:block">Hi, {userData.first_name}</span>
//                <button onClick={handleLogout} className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors">Logout</button>
//             </div>
//           ) : (
//             <Link href="/login" className="text-gray-600 hover:text-gycora transition-colors">
//               {/* User Icon */}
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
//             </Link>
//           )}

//           <button className="text-gray-600 hover:text-gycora transition-colors relative">
//             {/* Shopping Bag Icon */}
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
//             <span className="absolute -top-1.5 -right-1.5 bg-gycora text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">0</span>
//           </button>
//         </div>
//       </div>

//       {/* Bottom Bar: Navigation Menu */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hidden md:block border-t border-gray-100">
//         <nav className="flex justify-center space-x-10 h-12 items-center text-sm font-semibold text-gray-700">
//           <Link href="#" className="hover:text-gycora transition-colors flex items-center gap-1">Shop by Category <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></Link>
//           <Link href="#" className="hover:text-gycora transition-colors">Best Sellers</Link>
//           <Link href="#" className="hover:text-gycora transition-colors flex items-center gap-1">Collections <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></Link>
//           <Link href="#" className="hover:text-gycora transition-colors">Limited Edition</Link>
//           <Link href="#" className="hover:text-gycora transition-colors">Gift Sets & Kits</Link>
//           <Link href="#" className="hover:text-gycora transition-colors">Accessories</Link>
//           <Link href="/products" className="text-gycora hover:text-gycora-dark transition-colors">Shop All</Link>
//         </nav>
//       </div>
//     </header>
//   );
// }

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useCart } from "@/context/CartContext"; // <-- IMPORT CONTEXT

export default function Header() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  // Ambil state dari Global Cart
  const {
    cartItems,
    cartTotalItems,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    fetchCart,
  } = useCart();

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("user_token");
    const storedUser = localStorage.getItem("user_data");
    if (token && storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: "Keluar?",
      text: "Anda akan keluar dari sesi ini.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#059669",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, Keluar",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("user_token");
        localStorage.removeItem("user_data");
        setUserData(null);
        router.push("/");
        Swal.fire({
          title: "Berhasil Keluar",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  // --- LOGIKA UPDATE & HAPUS CART MENGGUNAKAN GOLANG API ---
  const handleRemoveItem = async (id: number) => {
    const token = localStorage.getItem("user_token");
    await fetch(`http://localhost:8080/api/carts/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchCart(); // Refresh data keranjang
  };

  const handleUpdateQty = async (id: number, newQty: number) => {
    if (newQty < 1) return;
    const token = localStorage.getItem("user_token");
    const res = await fetch(`http://localhost:8080/api/carts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ quantity: newQty }),
    });
    if (!res.ok) {
      Swal.fire("Peringatan", "Stok tidak mencukupi", "warning");
    }
    fetchCart(); // Refresh data
  };

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(angka);
  };

  if (!isClient)
    return <header className="h-32 bg-white border-b border-gray-200"></header>;

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex-1 flex items-center">
            {/* Search (Kosongkan dulu) */}
          </div>

          <div
            className="flex-shrink-0 flex items-center justify-center cursor-pointer"
            onClick={() => router.push("/")}
          >
            <span className="text-4xl font-extrabold text-gycora tracking-tighter italic">
              Gycora<span className="text-xs align-top super">®</span>
            </span>
          </div>

          {/* <div className="flex-1 flex items-center justify-end gap-5">
            {userData ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-gray-800 hidden md:block">
                  Hi, {userData.first_name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : ( */}
          <div className="flex-1 flex items-center justify-end gap-5">
            {userData ? (
              <div className="flex items-center gap-4">
                {/* [PERBAIKAN] Profil yang bisa diklik */}
                <Link
                  href="/profile"
                  className="flex items-center gap-2 group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-gycora-light text-gycora-dark flex items-center justify-center font-bold text-sm group-hover:bg-gycora group-hover:text-white transition-colors">
                    {userData.first_name.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-gray-800 hidden md:block group-hover:text-gycora transition-colors">
                    Hi, {userData.first_name}
                  </span>
                </Link>
                {/* Garis Pembatas */}
                <div className="hidden md:block h-5 w-px bg-gray-300"></div>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-gray-600 hover:text-gycora transition-colors"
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
                    strokeWidth="1.5"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </Link>
            )}

            {/* TOMBOL KERANJANG (Diberi ID 'cart-icon' untuk target Animasi Terbang) */}
            <button
              id="cart-icon"
              onClick={() => setIsCartOpen(true)}
              className="text-gray-600 hover:text-gycora transition-colors relative"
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
                  strokeWidth="1.5"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {cartTotalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gycora text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Bawah */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hidden md:block border-t border-gray-100">
          <nav className="flex justify-center space-x-10 h-12 items-center text-sm font-semibold text-gray-700">
            {/* <Link href="/products" className="text-gycora hover:text-gycora-dark transition-colors">Shop All</Link> */}

            {/* Bottom Bar: Navigation Menu */}

            <Link
              href="#"
              className="hover:text-gycora transition-colors flex items-center gap-1"
            >
              Shop by Category{" "}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </Link>
            <Link href="#" className="hover:text-gycora transition-colors">
              Best Sellers
            </Link>
            <Link
              href="#"
              className="hover:text-gycora transition-colors flex items-center gap-1"
            >
              Collections{" "}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </Link>
            <Link href="#" className="hover:text-gycora transition-colors">
              Limited Edition
            </Link>
            <Link href="#" className="hover:text-gycora transition-colors">
              Gift Sets & Kits
            </Link>
            <Link href="#" className="hover:text-gycora transition-colors">
              Accessories
            </Link>
            <Link
              href="/products"
              className="text-gycora hover:text-gycora-dark transition-colors"
            >
              Shop All
            </Link>
          </nav>
        </div>
      </header>

      {/* ========================================================= */}
      {/* UI SLIDE-OUT CART (Menyamping dari Kanan) */}
      {/* ========================================================= */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        {/* Backdrop Hitam */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        ></div>

        {/* Kotak Putih yang Meluncur */}
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-extrabold text-gray-900">
              Keranjang Belanja
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-gray-400 hover:text-gray-900 transition-colors p-2"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <svg
                  className="w-16 h-16 opacity-20"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <p>Keranjang Anda masih kosong.</p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    router.push("/products");
                  }}
                  className="px-6 py-2 bg-gycora text-white rounded-full text-sm font-bold mt-4"
                >
                  Belanja Sekarang
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-bold text-gray-900 line-clamp-2">
                          {item.product.name}
                        </h3>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                      <p className="text-gycora font-bold text-sm mt-1">
                        {formatRupiah(item.product.price)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-300 rounded-md">
                        <button
                          onClick={() =>
                            handleUpdateQty(item.id, item.quantity - 1)
                          }
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQty(item.id, item.quantity + 1)
                          }
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="p-6 border-t border-gray-100 bg-gray-50 space-y-4">
              <div className="flex justify-between text-base font-bold text-gray-900">
                <p>Subtotal</p>
                <p>{formatRupiah(cartSubtotal)}</p>
              </div>
              <p className="text-xs text-gray-500">
                Pajak dan ongkos kirim akan dihitung saat checkout.
              </p>
              {/* <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg">
                Lanjut ke Checkout
              </button> */}
              <button
                onClick={() => {
                  setIsCartOpen(false); // Tutup keranjang
                  router.push("/checkout"); // Arahkan ke halaman checkout
                }}
                className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
              >
                Lanjut ke Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
