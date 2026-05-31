/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";

// export default function Home() {
//   const router = useRouter();
//   const [isClient, setIsClient] = useState(false);
//   const [userData, setUserData] = useState<any>(null);

//   // useEffect ini berjalan hanya sekali saat halaman dimuat di browser
//   useEffect(() => {
//     setIsClient(true); // Penanda bahwa komponen sudah di-render di client-side (mencegah Hydration Error)
    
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
//       confirmButtonColor: '#059669', // gycora
//       cancelButtonColor: '#d33',
//       confirmButtonText: 'Ya, Keluar'
//     }).then((result) => {
//       if (result.isConfirmed) {
//         localStorage.removeItem("user_token");
//         localStorage.removeItem("user_data");
//         setUserData(null); // Reset state agar UI langsung berubah menjadi Guest Mode
//         Swal.fire({
//           title: 'Berhasil Keluar',
//           icon: 'success',
//           timer: 1500,
//           showConfirmButton: false
//         });
//       }
//     });
//   };

//   // Mencegah kedipan UI (Hydration Mismatch) dengan menunggu client-side mount
//   if (!isClient) {
//     return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      
//       {/* Header / Navbar Sederhana */}
//       <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm flex justify-between items-center">
//         <div className="text-2xl font-extrabold text-gycora tracking-tight">Gycora</div>
        
//         <nav className="hidden sm:flex gap-6">
//           <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gycora transition-colors">Produk Kami</Link>
//           <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gycora transition-colors">Tentang Kami</Link>
//           <Link href="#" className="text-sm font-medium text-gray-600 hover:text-gycora transition-colors">Kontak</Link>
//         </nav>

//         <div>
//           {userData ? (
//              <div className="flex items-center gap-4">
//                 <span className="text-sm font-medium text-gray-800 hidden md:block">
//                   Halo, {userData.first_name}!
//                 </span>
//                 <button 
//                   onClick={handleLogout}
//                   className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
//                 >
//                   Keluar
//                 </button>
//              </div>
//           ) : (
//             <div className="flex gap-3">
//               <Link href="/login" className="px-4 py-2 text-sm font-medium text-gycora bg-gycora-light rounded-lg hover:bg-gycora/20 transition-colors">
//                 Masuk
//               </Link>
//               <Link href="/register" className="px-4 py-2 text-sm font-medium text-white bg-gycora rounded-lg hover:bg-gycora-dark transition-colors">
//                 Daftar
//               </Link>
//             </div>
//           )}
//         </div>
//       </header>

//       {/* Main Hero Section */}
//       <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        
//         {userData ? (
//           // ==============================
//           // AUTHENTICATED MODE UI
//           // ==============================
//           <div className="space-y-8 animate-fade-in-up">
//             <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
//               Selamat datang kembali, <span className="text-gycora">{userData.first_name}</span>.
//             </h1>
//             <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-500">
//               Katalog rambut premium terbaru kami sudah menanti Anda. Nikmati penawaran eksklusif untuk member Gycora.
//             </p>
//             <div className="flex justify-center gap-4 pt-4">
//               <button className="px-8 py-3 text-base font-bold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl">
//                 Mulai Belanja
//               </button>
//               <button className="px-8 py-3 text-base font-bold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all">
//                 Profil Saya
//               </button>
//             </div>
//           </div>
//         ) : (
//           // ==============================
//           // GUEST MODE UI
//           // ==============================
//           <div className="space-y-8 animate-fade-in-up">
//             <div className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-gycora-dark bg-gycora-light uppercase">
//               Perawatan Rambut Premium
//             </div>
//             <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
//               Tingkatkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-gycora to-emerald-400">Kepercayaan Diri</span><br className="hidden sm:block" /> dari Akar hingga Ujung.
//             </h1>
//             <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-500">
//               Temukan koleksi produk perawatan rambut Gycora yang diformulasikan secara khusus untuk memenuhi kebutuhan mahkota kepala Anda.
//             </p>
//             <div className="flex justify-center pt-4">
//                <Link href="/register" className="px-8 py-3.5 text-lg font-bold text-white bg-gycora rounded-full hover:bg-gycora-dark transition-all shadow-[0_4px_14px_0_rgba(5,150,105,0.39)] hover:shadow-[0_6px_20px_rgba(5,150,105,0.23)] hover:-translate-y-0.5">
//                   Eksplorasi Katalog Kami
//                </Link>
//             </div>
//           </div>
//         )}
//       </main>

//       {/* Footer Sederhana */}
//       <footer className="py-8 text-center text-sm text-gray-400 bg-white border-t border-gray-200">
//         &copy; {new Date().getFullYear()} Gycora Official. All rights reserved.
//       </footer>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    setIsClient(true);
    const storedUser = localStorage.getItem("user_data");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  if (!isClient) return <div className="min-h-[70vh] flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-white to-gray-50">
      
      {userData ? (
        // AUTHENTICATED MODE UI
        <div className="space-y-8 animate-fade-in-up max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Selamat datang kembali, <span className="text-gycora">{userData.first_name}</span>.
          </h1>
          <p className="mx-auto text-lg sm:text-xl text-gray-500">
            Katalog rambut premium terbaru kami sudah menanti Anda. Nikmati penawaran eksklusif untuk member Gycora.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button className="px-8 py-3 text-base font-bold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl">
              Mulai Belanja
            </button>
            <button className="px-8 py-3 text-base font-bold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all">
              Profil Saya
            </button>
          </div>
        </div>
      ) : (
        // GUEST MODE UI
        <div className="space-y-8 animate-fade-in-up max-w-4xl">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-gycora-dark bg-gycora-light uppercase">
            Perawatan Rambut Premium
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Tingkatkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-gycora to-emerald-400">Kepercayaan Diri</span><br className="hidden sm:block" /> dari Akar hingga Ujung.
          </h1>
          <p className="mx-auto text-lg sm:text-xl text-gray-500">
            Temukan koleksi produk perawatan rambut Gycora yang diformulasikan secara khusus untuk memenuhi kebutuhan mahkota kepala Anda.
          </p>
          <div className="flex justify-center pt-4">
             <Link href="/register" className="px-8 py-3.5 text-lg font-bold text-white bg-gycora rounded-full hover:bg-gycora-dark transition-all shadow-[0_4px_14px_0_rgba(5,150,105,0.39)] hover:shadow-[0_6px_20px_rgba(5,150,105,0.23)] hover:-translate-y-0.5">
                Eksplorasi Katalog Kami
             </Link>
          </div>
        </div>
      )}

    </div>
  );
}