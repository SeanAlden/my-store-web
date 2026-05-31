"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";

interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  usertype: string;
  is_subscribed: boolean;
  created_at: string;
}

export default function AdminUsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      // Idealnya Anda mengirimkan token admin di headers, 
      // tapi karena kita buat endpoint public sementara di Golang, fetch biasa sudah cukup.
      const res = await fetch("http://localhost:8080/api/admin/users");
      if (!res.ok) throw new Error("Gagal load data pelanggan");
      const data = await res.json();
      setUsers(data || []);
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Gagal memuat daftar pelanggan", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-[70vh]"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gycora"></div></div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daftar Pelanggan</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola data pengguna terdaftar di Gycora.</p>
        </div>
        <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg text-sm font-bold border border-emerald-100">
          Total: {users.length} Pelanggan
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase">Pelanggan</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase">Email</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase text-center">Status Berlangganan</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase">Tanggal Daftar</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gycora-light text-gycora-dark flex items-center justify-center font-bold text-sm">
                      {u.first_name.charAt(0)}{u.last_name.charAt(0)}
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-gray-900 block">{u.first_name} {u.last_name}</span>
                      <span className="text-xs text-gray-500">ID: {u.id}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{u.email}</td>
                  <td className="p-4 text-center">
                    {u.is_subscribed ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Subscribed</span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">Reguler</span>
                    )}
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {formatDate(u.created_at)}
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gycora hover:text-gycora-dark text-sm font-medium transition-colors">
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">Belum ada pelanggan yang terdaftar.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}