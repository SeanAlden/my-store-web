// import Link from "next/link";
// import React from "react";

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
//       {/* SIDEBAR */}
//       <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm z-10 hidden md:flex">
//         {/* Logo Area */}
//         <div className="h-16 flex items-center px-6 border-b border-gray-100">
//           <span className="text-2xl font-extrabold text-gycora tracking-tight">Gycora</span>
//           <span className="ml-2 text-sm font-medium text-gray-400 mt-1">Admin</span>
//         </div>

//         {/* Menu Navigasi */}
//         <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
//           <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-4">
//             Menu
//           </p>
          
//           <Link 
//             href="/admin/categories" 
//             className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gycora-light hover:text-gycora-dark transition-colors font-medium group"
//           >
//             {/* Ikon Tag/Label untuk Kategori (SVG Murni agar tidak perlu instal library) */}
//             <svg className="w-5 h-5 text-gray-400 group-hover:text-gycora transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
//             </svg>
//             Categories
//           </Link>

//           <Link 
//             href="/admin/products" // Nanti kita ubah ke /admin/products
//             className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium opacity-70"
//           >
//             {/* Ikon Box untuk Produk */}
//             <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
//             </svg>
//             Products
//           </Link>
//         </nav>

//         {/* Footer Sidebar */}
//         <div className="p-4 border-t border-gray-100">
//           <button className="flex items-center gap-3 px-4 py-2 w-full text-left rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium text-sm">
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//             </svg>
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 flex flex-col overflow-hidden">
        
//         {/* HEADER */}
//         <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 shadow-sm z-0">
//           {/* Bagian Kiri Header (Kosong atau untuk tombol menu mobile nantinya) */}
//           <div>
//              <h2 className="text-xl font-semibold text-gray-800 hidden sm:block">Dashboard</h2>
//           </div>

//           {/* Bagian Kanan Header (Profil) */}
//           <div className="flex items-center gap-4">
            
//             {/* Tombol Notifikasi Dummy */}
//             <button className="text-gray-400 hover:text-gycora transition-colors relative">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
//               </svg>
//               <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
//             </button>

//             <div className="h-8 w-px bg-gray-200 mx-1"></div>

//             {/* Profil User */}
//             <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
//               <div className="text-right hidden sm:block">
//                 <p className="text-sm font-bold text-gray-900 leading-tight">Sean Alden</p>
//                 <p className="text-xs text-gycora-dark font-medium">Admin</p>
//               </div>
//               {/* Avatar Dummy Otomatis menggunakan inisial nama */}
//               <img 
//                 src="https://ui-avatars.com/api/?name=Sean+Alden&background=059669&color=fff&bold=true" 
//                 alt="Profile Avatar" 
//                 className="h-9 w-9 rounded-full ring-2 ring-gycora-light object-cover"
//               />
//             </div>
//           </div>
//         </header>

//         {/* AREA KONTEN DINAMIS (Halaman Categories/Products akan masuk ke sini) */}
//         <main className="flex-1 overflow-y-auto bg-gray-50/50">
//           {children}
//         </main>

//       </div>
//     </div>
//   );
// }

// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import React, { useState } from "react";
// import Swal from "sweetalert2";

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const pathname = usePathname(); // Untuk mengetahui halaman mana yang sedang aktif

//   // =====================================================================
//   // [SOLUSI] CEGAT RUTE LOGIN
//   // Jika user berada di halaman login, JANGAN render sidebar dan header.
//   // Langsung kembalikan children (isi halaman login) secara polos.
//   // =====================================================================
//   if (pathname === "/admin/login") {
//     return <>{children}</>;
//   }

//   const handleLogout = () => {
//     Swal.fire({
//       icon: 'info',
//       title: 'Segera Hadir!',
//       text: 'Fitur autentikasi dan logout sedang dalam tahap pengerjaan.',
//       confirmButtonColor: '#059669' // Warna gycora
//     });
//   };

//   return (
//     <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
//       {/* SIDEBAR */}
//       <aside 
//         className={`${
//           isSidebarOpen ? "w-64" : "w-20"
//         } bg-white border-r border-gray-200 flex flex-col shadow-sm z-10 transition-all duration-300 ease-in-out hidden md:flex`}
//       >
//         {/* Logo Area */}
//         <div className={`h-16 flex items-center border-b border-gray-100 overflow-hidden whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'px-6' : 'justify-center px-0'}`}>
//           <span className="text-2xl font-extrabold text-gycora tracking-tight">
//             {isSidebarOpen ? "Gycora" : "G"}
//           </span>
//           {isSidebarOpen && (
//             <span className="ml-2 text-sm font-medium text-gray-400 mt-1">Admin</span>
//           )}
//         </div>

//         {/* Menu Navigasi */}
//         <nav className="flex-1 p-4 space-y-2 overflow-y-auto overflow-x-hidden">
//           {isSidebarOpen ? (
//              <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-4 transition-opacity duration-300">
//                Menu
//              </p>
//           ) : (
//             <div className="h-6 mt-4"></div> // Spacer saat tertutup
//           )}
          
//           <Link 
//             href="/admin/categories" 
//             title={!isSidebarOpen ? "Kategori" : ""}
//             className={`flex items-center gap-3 py-2.5 rounded-lg font-medium group transition-colors ${
//               pathname.includes('/categories') 
//                 ? "bg-gycora-light text-gycora-dark" 
//                 : "text-gray-700 hover:bg-gray-100"
//             } ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
//           >
//             <svg className={`w-6 h-6 shrink-0 transition-colors ${pathname.includes('/categories') ? "text-gycora" : "text-gray-400 group-hover:text-gycora"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
//             </svg>
//             {isSidebarOpen && <span className="truncate">Categories</span>}
//           </Link>

//           <Link 
//             href="/admin/products"
//             title={!isSidebarOpen ? "Produk" : ""}
//             className={`flex items-center gap-3 py-2.5 rounded-lg font-medium group transition-colors ${
//               pathname.includes('/products') 
//                 ? "bg-gycora-light text-gycora-dark" 
//                 : "text-gray-700 hover:bg-gray-100"
//             } ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
//           >
//             <svg className={`w-6 h-6 shrink-0 transition-colors ${pathname.includes('/products') ? "text-gycora" : "text-gray-400 group-hover:text-gycora"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
//             </svg>
//             {isSidebarOpen && <span className="truncate">Products</span>}
//           </Link>
//         </nav>

//         {/* Footer Sidebar */}
//         <div className="p-4 border-t border-gray-100">
//           <button 
//             onClick={handleLogout}
//             title={!isSidebarOpen ? "Logout" : ""}
//             className={`flex items-center gap-3 py-2 w-full text-left rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium text-sm ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
//           >
//             <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//             </svg>
//             {isSidebarOpen && <span>Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <div className="flex-1 flex flex-col overflow-hidden">
        
//         {/* HEADER */}
//         <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shadow-sm z-0">
//           {/* Bagian Kiri Header (Tombol Toggle) */}
//           <div className="flex items-center gap-4">
//             <button 
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//               className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gycora/20"
//               title="Toggle Sidebar"
//             >
//                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   {/* Ikon Hamburger (Garis 3) */}
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
//                </svg>
//             </button>
             
//              {/* Pathname Breadcrumb (Opsional, agar header tidak terlalu kosong) */}
//              <h2 className="text-lg font-semibold text-gray-800 hidden sm:block capitalize">
//                 {pathname.split('/').pop() || 'Dashboard'}
//              </h2>
//           </div>

//           {/* Bagian Kanan Header (Profil) */}
//           <div className="flex items-center gap-4">
            
//             <button className="text-gray-400 hover:text-gycora transition-colors relative p-2 rounded-lg hover:bg-gray-50">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
//               </svg>
//               <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
//             </button>

//             <div className="h-8 w-px bg-gray-200 mx-1"></div>

//             <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
//               <div className="text-right hidden sm:block">
//                 <p className="text-sm font-bold text-gray-900 leading-tight">Sean Alden</p>
//                 <p className="text-xs text-gycora-dark font-medium">Admin</p>
//               </div>
//               <img 
//                 src="https://ui-avatars.com/api/?name=Sean+Alden&background=059669&color=fff&bold=true" 
//                 alt="Profile Avatar" 
//                 className="h-9 w-9 rounded-full ring-2 ring-gycora-light object-cover"
//               />
//             </div>
//           </div>
//         </header>

//         {/* AREA KONTEN DINAMIS */}
//         <main className="flex-1 overflow-y-auto bg-gray-50/50">
//           {children}
//         </main>

//       </div>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; // Tambahkan useRouter
import React, { useState, useEffect } from "react"; // Tambahkan useEffect
import Swal from "sweetalert2";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false); // State untuk Satpam
  const pathname = usePathname();
  const router = useRouter();

  // =====================================================================
  // [SOLUSI SATPAM] ROUTE GUARD (CLIENT-SIDE MIDDLEWARE)
  // =====================================================================
  useEffect(() => {
    // 1. Abaikan pengecekan jika sedang di halaman login admin
    if (pathname === "/admin/login") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthorized(true);
      return;
    }

    // 2. Cek tiket masuk (Token & Data User)
    const token = localStorage.getItem("admin_token");
    const userStr = localStorage.getItem("admin_user");

    if (!token || !userStr) {
      // Tidak punya tiket -> Usir ke halaman login
      router.replace("/admin/login");
      return;
    }

    // 3. Cek Tipe Akses (Role-Based Access Control)
    const user = JSON.parse(userStr);
    const allowedRoles = ['admin', 'superadmin', 'gudang', 'accounting'];
    
    if (!allowedRoles.includes(user.usertype)) {
      // User biasa nyasar ke Admin -> Usir!
      Swal.fire("Akses Ditolak", "Halaman ini khusus untuk Staf Manajemen.", "error");
      router.replace("/login"); // Buang ke login publik
      return;
    }

    // Lolos semua sensor -> Silakan masuk
    setIsAuthorized(true);
  }, [pathname, router]);

  const handleLogout = () => {
    Swal.fire({
      title: 'Keluar dari Portal?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, Keluar'
    }).then((result) => {
      if (result.isConfirmed) {
        // Hancurkan tiket akses
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_user");
        router.push("/admin/login");
      }
    });
  };

  // Jika belum lolos otorisasi, jangan render struktur dasbor (mencegah kedipan UI)
  if (!isAuthorized) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Memverifikasi Akses...</div>;
  }

  // Jika sedang di halaman login, tampilkan form polos
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // JIKA LOLOS, TAMPILKAN LAYOUT ADMIN FULL:
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <aside 
        className={`${
          isSidebarOpen ? "w-64" : "w-20"
        } bg-white border-r border-gray-200 flex flex-col shadow-sm z-10 transition-all duration-300 ease-in-out hidden md:flex`}
      >
        {/* ... (Kode Header dan Navigasi Logo Anda Tetap Sama Persis Seperti Sebelumnya) ... */}
        
        {/* Logo Area */}
        <div className={`h-16 flex items-center border-b border-gray-100 overflow-hidden whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'px-6' : 'justify-center px-0'}`}>
          <span className="text-2xl font-extrabold text-gycora tracking-tight">
            {isSidebarOpen ? "Gycora" : "G"}
          </span>
          {isSidebarOpen && (
            <span className="ml-2 text-sm font-medium text-gray-400 mt-1">Admin</span>
          )}
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto overflow-x-hidden">
          {isSidebarOpen ? (
             <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-4 transition-opacity duration-300">
               Menu
             </p>
          ) : (
            <div className="h-6 mt-4"></div>
          )}
          
          <Link 
            href="/admin/dashboard" 
            title={!isSidebarOpen ? "Dashboard" : ""}
            className={`flex items-center gap-3 py-2.5 rounded-lg font-medium group transition-colors ${
              pathname.includes('/dashboard') 
                ? "bg-gycora-light text-gycora-dark" 
                : "text-gray-700 hover:bg-gray-100"
            } ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
          >
            <svg className={`w-6 h-6 shrink-0 transition-colors ${pathname.includes('/dashboard') ? "text-gycora" : "text-gray-400 group-hover:text-gycora"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            {isSidebarOpen && <span className="truncate">Dashboard</span>}
          </Link>

          <Link 
            href="/admin/categories" 
            title={!isSidebarOpen ? "Kategori" : ""}
            className={`flex items-center gap-3 py-2.5 rounded-lg font-medium group transition-colors ${
              pathname.includes('/categories') 
                ? "bg-gycora-light text-gycora-dark" 
                : "text-gray-700 hover:bg-gray-100"
            } ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
          >
            <svg className={`w-6 h-6 shrink-0 transition-colors ${pathname.includes('/categories') ? "text-gycora" : "text-gray-400 group-hover:text-gycora"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            {isSidebarOpen && <span className="truncate">Categories</span>}
          </Link>

          <Link 
            href="/admin/products"
            title={!isSidebarOpen ? "Produk" : ""}
            className={`flex items-center gap-3 py-2.5 rounded-lg font-medium group transition-colors ${
              pathname.includes('/products') 
                ? "bg-gycora-light text-gycora-dark" 
                : "text-gray-700 hover:bg-gray-100"
            } ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
          >
            <svg className={`w-6 h-6 shrink-0 transition-colors ${pathname.includes('/products') ? "text-gycora" : "text-gray-400 group-hover:text-gycora"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            {isSidebarOpen && <span className="truncate">Products</span>}
          </Link>

          {/* MENU PELANGGAN */}
          <Link 
            href="/admin/users" 
            title={!isSidebarOpen ? "Pelanggan" : ""}
            className={`flex items-center gap-3 py-2.5 rounded-lg font-medium group transition-colors ${
              pathname.includes('/users') 
                ? "bg-gycora-light text-gycora-dark" 
                : "text-gray-700 hover:bg-gray-100"
            } ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
          >
            <svg className={`w-6 h-6 shrink-0 transition-colors ${pathname.includes('/users') ? "text-gycora" : "text-gray-400 group-hover:text-gycora"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            {isSidebarOpen && <span className="truncate">Customers</span>}
          </Link>
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            title={!isSidebarOpen ? "Logout" : ""}
            className={`flex items-center gap-3 py-2 w-full text-left rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium text-sm ${isSidebarOpen ? "px-4" : "justify-center px-0"}`}
          >
            <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* HEADER */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shadow-sm z-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gycora/20"
              title="Toggle Sidebar"
            >
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
               </svg>
            </button>
             
             <h2 className="text-lg font-semibold text-gray-800 hidden sm:block capitalize">
                {pathname.split('/').pop() || 'Dashboard'}
             </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Bagian Kanan Tetap Sama */}
            <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900 leading-tight">Admin Gycora</p>
                <p className="text-xs text-gycora-dark font-medium">Staf Manajemen</p>
              </div>
              <img 
                src="https://ui-avatars.com/api/?name=Admin&background=059669&color=fff&bold=true" 
                alt="Profile Avatar" 
                className="h-9 w-9 rounded-full ring-2 ring-gycora-light object-cover"
              />
            </div>
          </div>
        </header>

        {/* AREA KONTEN DINAMIS */}
        <main className="flex-1 overflow-y-auto bg-gray-50/50">
          {children}
        </main>

      </div>
    </div>
  );
}