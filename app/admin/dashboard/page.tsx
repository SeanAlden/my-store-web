// /* eslint-disable react-hooks/set-state-in-effect */
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// export default function AdminDashboard() {
//   const [adminName, setAdminName] = useState("Admin");

//   useEffect(() => {
//     const userStr = localStorage.getItem("admin_user");
//     if (userStr) {
//       const user = JSON.parse(userStr);
//       setAdminName(user.first_name);
//     }
//   }, []);

//   return (
//     <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up">
      
//       {/* HEADER DASHBOARD */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Ikhtisar Bisnis</h1>
//           <p className="text-gray-500 mt-1">Selamat datang kembali, <span className="font-semibold text-gycora">{adminName}</span>. Berikut performa Gycora hari ini.</p>
//         </div>
//         <div className="flex gap-3">
//           <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition shadow-sm">
//             Unduh Laporan
//           </button>
//           <Link href="/admin/products/create" className="px-4 py-2 bg-gycora text-white rounded-lg text-sm font-medium hover:bg-gycora-dark transition shadow-md shadow-emerald-500/20">
//             + Tambah Produk
//           </Link>
//         </div>
//       </div>

//       {/* STATISTIK UTAMA (Efek Kartu Premium) */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {/* Card 1 */}
//         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
//           <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
//             <svg className="w-24 h-24 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path></svg>
//           </div>
//           <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Pendapatan Bulan Ini</p>
//           <h3 className="text-3xl font-extrabold text-gray-900">Rp 48.5M</h3>
//           <p className="text-sm text-emerald-600 mt-2 font-medium flex items-center gap-1">
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
//             +12.5% dari bulan lalu
//           </p>
//         </div>

//         {/* Card 2 */}
//         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
//           <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Pesanan Aktif</p>
//           <h3 className="text-3xl font-extrabold text-gray-900">124</h3>
//           <p className="text-sm text-amber-500 mt-2 font-medium flex items-center gap-1">
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
//             Perlu diproses segera
//           </p>
//         </div>

//         {/* Card 3 */}
//         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
//           <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Katalog Produk</p>
//           <h3 className="text-3xl font-extrabold text-gray-900">45</h3>
//           <p className="text-sm text-red-500 mt-2 font-medium flex items-center gap-1">
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
//             3 produk stok menipis
//           </p>
//         </div>

//         {/* Card 4 */}
//         <div className="bg-gradient-to-br from-gycora to-gycora-dark p-6 rounded-2xl shadow-lg border border-emerald-700 relative overflow-hidden text-white">
//           <p className="text-sm font-semibold text-emerald-100 uppercase tracking-wider mb-1">Pelanggan Baru</p>
//           <h3 className="text-3xl font-extrabold">+892</h3>
//           <p className="text-sm text-white mt-2 font-medium">
//             Tumbuh pesat minggu ini!
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* GRAFIK DUMMY (Akan sangat mengesankan secara visual) */}
//         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-lg font-bold text-gray-900">Tren Penjualan (7 Hari Terakhir)</h2>
//             <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 outline-none">
//               <option>Minggu Ini</option>
//               <option>Bulan Ini</option>
//             </select>
//           </div>
          
//           {/* Grafik CSS Murni */}
//           <div className="h-64 flex items-end gap-2 sm:gap-4 pt-4 border-b border-gray-100 pb-2 relative">
//             {/* Garis Pembantu */}
//             <div className="absolute w-full border-t border-dashed border-gray-200 top-1/4"></div>
//             <div className="absolute w-full border-t border-dashed border-gray-200 top-2/4"></div>
//             <div className="absolute w-full border-t border-dashed border-gray-200 top-3/4"></div>
            
//             {/* Batang Grafik */}
//             {[40, 65, 45, 80, 55, 90, 75].map((height, i) => (
//               <div key={i} className="flex-1 flex flex-col justify-end relative group cursor-pointer z-10">
//                 {/* Tooltip Hover */}
//                 <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded transition-opacity whitespace-nowrap">
//                   Rp {height} Juta
//                 </div>
//                 <div 
//                   className={`w-full rounded-t-sm transition-all duration-500 ease-out group-hover:bg-gycora-dark ${i === 5 ? 'bg-gycora' : 'bg-gycora-light'}`}
//                   style={{ height: `${height}%` }}
//                 ></div>
//                 <div className="text-center text-xs text-gray-400 mt-2 font-medium">H-{7-i}</div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* TRANSAKSI TERBARU */}
//         <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-lg font-bold text-gray-900">Pesanan Masuk</h2>
//             <Link href="#" className="text-sm font-medium text-gycora hover:underline">Lihat Semua</Link>
//           </div>
          
//           <div className="space-y-5">
//             {[
//               { id: "INV-001", name: "Sarah Johnson", item: "Hair Serum", status: "Dibayar", color: "bg-emerald-100 text-emerald-700" },
//               { id: "INV-002", name: "Budi Santoso", item: "Shampoo 500ml", status: "Pending", color: "bg-amber-100 text-amber-700" },
//               { id: "INV-003", name: "Ayu Lestari", item: "Conditioner", status: "Dikirim", color: "bg-blue-100 text-blue-700" },
//               { id: "INV-004", name: "Michael Chen", item: "Hair Mask", status: "Dibayar", color: "bg-emerald-100 text-emerald-700" },
//             ].map((tx, i) => (
//               <div key={i} className="flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center font-bold text-gray-500 text-sm">
//                     {tx.name.charAt(0)}
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-gray-900">{tx.name}</p>
//                     <p className="text-xs text-gray-500">{tx.id} • {tx.item}</p>
//                   </div>
//                 </div>
//                 <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${tx.color}`}>
//                   {tx.status}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

// --- DATA DUMMY GRAFIK PENJUALAN TAHUNAN ---
const salesData = [
  { month: 'Jan', revenue: 25 },
  { month: 'Feb', revenue: 35 },
  { month: 'Mar', revenue: 30 },
  { month: 'Apr', revenue: 45 },
  { month: 'May', revenue: 60 },
  { month: 'Jun', revenue: 55 },
  { month: 'Jul', revenue: 75 },
  { month: 'Aug', revenue: 85 },
  { month: 'Sep', revenue: 70 },
  { month: 'Oct', revenue: 90 },
  { month: 'Nov', revenue: 110 },
  { month: 'Dec', revenue: 140 }, // Puncak akhir tahun
];

// --- DATA DUMMY PIE CHART (TOP 5 PRODUK) ---
const topProductsData = [
  { name: 'Revitalizing Shampoo', value: 450 },
  { name: 'Argan Hair Serum', value: 300 },
  { name: 'Repair Mask', value: 250 },
  { name: 'Volume Conditioner', value: 150 },
  { name: 'Scalp Tonic', value: 100 },
];
// Palet warna hijau khas Gycora dari gelap ke terang
const PIE_COLORS = ['#065f46', '#059669', '#10b981', '#34d399', '#6ee7b7'];

export default function AdminDashboard() {
  const [adminName, setAdminName] = useState("Admin");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const userStr = localStorage.getItem("admin_user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setAdminName(user.first_name);
    }
  }, []);

  // Format tooltip angka ke Rupiah (Juta)
  const formatRupiahTooltip = (value: number) => [`Rp ${value} Juta`, 'Pendapatan'];

  if (!isClient) return <div className="p-8 text-center text-gycora font-bold animate-pulse">Memuat Dasbor...</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up pb-20">
      
      {/* HEADER DASHBOARD */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-gray-500 mt-1">Selamat datang kembali, <span className="font-semibold text-gycora">{adminName}</span>. Berikut performa Gycora hari ini.</p>
        </div>
        {/* <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition shadow-sm">
            Unduh Laporan
          </button>
          <Link href="/admin/products/create" className="px-4 py-2 bg-gycora text-white rounded-lg text-sm font-medium hover:bg-gycora-dark transition shadow-md shadow-emerald-500/20">
            + Tambah Produk
          </Link>
        </div> */}
      </div>

      {/* STATISTIK UTAMA (Efek Kartu Premium) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
            <svg className="w-24 h-24 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path></svg>
          </div>
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Pendapatan Bulan Ini</p>
          <h3 className="text-3xl font-extrabold text-gray-900">Rp 140M</h3>
          <p className="text-sm text-emerald-600 mt-2 font-medium flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            +27.2% dari bulan lalu
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Pesanan Aktif</p>
          <h3 className="text-3xl font-extrabold text-gray-900">124</h3>
          <p className="text-sm text-amber-500 mt-2 font-medium flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Perlu diproses segera
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Katalog Produk</p>
          <h3 className="text-3xl font-extrabold text-gray-900">45</h3>
          <p className="text-sm text-red-500 mt-2 font-medium flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            3 produk stok menipis
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-gradient-to-br from-gycora to-gycora-dark p-6 rounded-2xl shadow-lg border border-emerald-700 relative overflow-hidden text-white">
          <p className="text-sm font-semibold text-emerald-100 uppercase tracking-wider mb-1">Pelanggan Baru</p>
          <h3 className="text-3xl font-extrabold">+892</h3>
          <p className="text-sm text-white mt-2 font-medium">
            Tumbuh pesat bulan ini!
          </p>
        </div>
      </div>

      {/* BARIS GRAFIK: BAR CHART & PIE CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* BAR CHART PENJUALAN (Col-span 2) */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">Tren Pendapatan 2026 (Juta Rupiah)</h2>
            <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 outline-none font-medium">
              <option>Tahun Ini</option>
              <option>Tahun Lalu</option>
            </select>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f9fafb'}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  formatter={formatRupiahTooltip}
                />
                <Bar dataKey="revenue" fill="#059669" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART PRODUK POPULER (Col-span 1) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h2 className="text-lg font-bold text-gray-900 mb-2">5 Produk Terlaris</h2>
          <p className="text-xs text-gray-500 mb-6">Berdasarkan volume penjualan (Unit)</p>
          
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topProductsData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {topProductsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '12px', color: '#4b5563' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* BARIS TRANSAKSI TERBARU (Full Width) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-gray-900">Pesanan Masuk Terbaru</h2>
          <Link href="#" className="text-sm font-medium text-gycora hover:text-gycora-dark transition-colors flex items-center gap-1">
            Lihat Semua Transaksi
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase">ID Pesanan</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase">Pelanggan</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase">Total Tagihan</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase text-center">Status</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { id: "INV-202604-001", name: "Sarah Johnson", amount: "Rp 450.000", status: "Dibayar", color: "bg-emerald-100 text-emerald-700" },
                { id: "INV-202604-002", name: "Budi Santoso", amount: "Rp 125.000", status: "Menunggu", color: "bg-amber-100 text-amber-700" },
                { id: "INV-202604-003", name: "Ayu Lestari", amount: "Rp 890.000", status: "Dikirim", color: "bg-blue-100 text-blue-700" },
                { id: "INV-202604-004", name: "Michael Chen", amount: "Rp 320.000", status: "Dibayar", color: "bg-emerald-100 text-emerald-700" },
              ].map((tx, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-mono text-gray-600">{tx.id}</td>
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gycora-light text-gycora-dark flex items-center justify-center font-bold text-xs">
                      {tx.name.charAt(0)}
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{tx.name}</span>
                  </td>
                  <td className="p-4 text-sm font-bold text-gray-900">{tx.amount}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${tx.color}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gycora hover:text-gycora-dark text-sm font-medium transition-colors">Proses</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}