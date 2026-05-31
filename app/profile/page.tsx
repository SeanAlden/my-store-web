/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

interface Address {
  id: number;
  receiver: { first_name: string; last_name: string; full_name: string };
  details: {
    region: string; location: string; type: string;
    city: string; province: string; postal_code: string;
    latitude: string; longitude: string;
  };
  is_default: boolean;
}

export default function UserProfile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);

  // --- State Modal Alamat ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    region: "", first_name_address: "", last_name_address: "",
    address_location: "", city: "", province: "", postal_code: "",
    location_type: "home", latitude: "", longitude: "", is_default: false
  });

  // --- State Modal Edit Profil ---
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileFormData, setProfileFormData] = useState({
    first_name: "", last_name: "", email: "", phone: "" // <-- Tambahan phone
  });

  useEffect(() => {
    const token = localStorage.getItem("user_token");
    const storedUser = localStorage.getItem("user_data");

    if (!token || !storedUser) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(storedUser));
    fetchAddresses(token);
  }, [router]);

  const fetchAddresses = async (token: string) => {
    try {
      const res = await fetch("http://localhost:8080/api/addresses", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAddresses(data || []);
      }
    } catch (error) {
      console.error("Gagal load alamat", error);
    } finally {
      setLoading(false);
    }
  };

  // --- Handlers untuk Profil ---
  const handleOpenProfileModal = () => {
    setProfileFormData({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phone: user.phone || "" // <-- Ambil phone saat modal dibuka
    });
    setIsProfileModalOpen(true);
  };

  const handleSubmitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("user_token");

    try {
      const res = await fetch("http://localhost:8080/api/profile", {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify(profileFormData)
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success", title: "Profil Diperbarui!", 
          timer: 1500, showConfirmButton: false
        });
        setIsProfileModalOpen(false);
        
        // Update state lokal dan localStorage agar tersinkronisasi
        setUser(data.user);
        localStorage.setItem("user_data", JSON.stringify(data.user));
        
        // Memaksa reload agar Header membaca nama baru dari localStorage
        setTimeout(() => window.location.reload(), 1500); 
      } else {
        Swal.fire("Gagal", data.message || "Gagal memperbarui profil", "error");
      }
    } catch (error) {
      Swal.fire("Error", "Terjadi kesalahan saat menyimpan data", "error");
    }
  };

  // --- Handlers untuk Alamat ---
  const handleOpenModal = (address: Address | null = null) => {
    if (address) {
      setEditingId(address.id);
      setFormData({
        region: address.details.region, first_name_address: address.receiver.first_name, last_name_address: address.receiver.last_name,
        address_location: address.details.location, city: address.details.city, province: address.details.province,
        postal_code: address.details.postal_code, location_type: address.details.type, latitude: address.details.latitude,
        longitude: address.details.longitude, is_default: address.is_default
      });
    } else {
      setEditingId(null);
      setFormData({
        region: "", first_name_address: "", last_name_address: "", address_location: "", city: "", province: "", postal_code: "",
        location_type: "home", latitude: "", longitude: "", is_default: false
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmitAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("user_token");
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `http://localhost:8080/api/addresses/${editingId}` : "http://localhost:8080/api/addresses";

    try {
      const res = await fetch(url, {
        method, headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        Swal.fire({ icon: "success", title: "Berhasil!", text: editingId ? "Alamat diperbarui." : "Alamat ditambahkan.", timer: 1500, showConfirmButton: false });
        setIsModalOpen(false);
        fetchAddresses(token!);
      } else { throw new Error("Gagal menyimpan alamat"); }
    } catch (error) { Swal.fire("Error", "Terjadi kesalahan saat menyimpan data", "error"); }
  };

  const handleDeleteAddress = async (id: number) => {
    const result = await Swal.fire({ title: "Hapus alamat?", text: "Tindakan ini tidak dapat dibatalkan.", icon: "warning", showCancelButton: true, confirmButtonColor: "#d33", confirmButtonText: "Hapus" });
    if (result.isConfirmed) {
      const token = localStorage.getItem("user_token");
      await fetch(`http://localhost:8080/api/addresses/${id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
      fetchAddresses(token!);
      Swal.fire("Terhapus!", "Alamat telah dihapus.", "success");
    }
  };

  if (loading || !user) {
    return <div className="min-h-screen flex justify-center items-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gycora"></div></div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* --- PROFIL PENGGUNA --- */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-gycora to-emerald-300 text-white flex items-center justify-center text-4xl font-bold shadow-md shrink-0 uppercase">
            {user.first_name.charAt(0)}{user.last_name.charAt(0)}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-gray-900">{user.first_name} {user.last_name}</h1>
            <p className="text-gray-500 mt-1">{user.email}</p>
            {/* Tampilkan nomor telepon di Profil */}
            <p className="text-gray-500 text-sm mt-1">
              {user.phone ? user.phone : <span className="italic">Belum ada nomor telepon</span>}
            </p>
            <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
              Gycora Member
            </div>
          </div>
          <button 
            onClick={handleOpenProfileModal}
            className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-colors text-sm shadow-sm"
          >
            Edit Profil
          </button>
        </div>

        {/* --- BUKU ALAMAT (ADDRESS BOOK) --- */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">Buku Alamat</h2>
            <button onClick={() => handleOpenModal()} className="px-5 py-2 bg-gycora text-white text-sm font-bold rounded-full hover:bg-gycora-dark transition-all shadow-md">
              + Tambah Alamat
            </button>
          </div>

          {addresses.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500 font-medium">Anda belum memiliki alamat tersimpan.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((addr) => (
                <div key={addr.id} className={`relative p-6 rounded-xl border-2 transition-all ${addr.is_default ? 'border-gycora bg-emerald-50/30' : 'border-gray-200 hover:border-gray-300'}`}>
                  {addr.is_default && <span className="absolute top-4 right-4 bg-gycora text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-sm">Utama</span>}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase bg-gray-100 px-2 py-1 rounded">
                      {addr.details.type === 'home' ? 'Rumah' : addr.details.type === 'office' ? 'Kantor' : 'Lainnya'}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{addr.receiver.full_name}</h3>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                    {addr.details.location} <br /> {addr.details.city}, {addr.details.province} <br /> {addr.details.postal_code}
                  </p>
                  <p className="text-sm font-medium text-gray-500 mt-2">Region: {addr.details.region}</p>
                  <div className="mt-6 flex items-center gap-4 pt-4 border-t border-gray-100">
                    <button onClick={() => handleOpenModal(addr)} className="text-sm font-bold text-gycora hover:text-gycora-dark transition-colors">Edit</button>
                    <div className="w-px h-4 bg-gray-300"></div>
                    <button onClick={() => handleDeleteAddress(addr.id)} className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ======================================================= */}
      {/* MODAL FORM EDIT PROFIL */}
      {/* ======================================================= */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900">Ubah Profil</h3>
              <button onClick={() => setIsProfileModalOpen(false)} className="text-gray-400 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmitProfile} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Depan</label>
                  <input type="text" required value={profileFormData.first_name} onChange={e => setProfileFormData({...profileFormData, first_name: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Belakang</label>
                  <input type="text" required value={profileFormData.last_name} onChange={e => setProfileFormData({...profileFormData, last_name: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input type="email" required value={profileFormData.email} onChange={e => setProfileFormData({...profileFormData, email: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" />
              </div>
              
              {/* Tambahan Input Nomor Telepon */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nomor Telepon</label>
                <input 
                  type="tel" 
                  placeholder="Contoh: 081234567890"
                  value={profileFormData.phone} 
                  onChange={e => setProfileFormData({...profileFormData, phone: e.target.value})} 
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" 
                />
              </div>
              
              <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
                <button type="button" onClick={() => setIsProfileModalOpen(false)} className="px-5 py-2 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-full transition-colors">Batal</button>
                <button type="submit" className="px-5 py-2 text-sm font-bold text-white bg-gycora hover:bg-gycora-dark rounded-full shadow-md transition-colors">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* MODAL FORM ALAMAT (Tetap sama seperti sebelumnya) */}
      {/* ======================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900">{editingId ? "Edit Alamat" : "Tambah Alamat Baru"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmitAddress} className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Nama Depan Penerima</label><input type="text" required value={formData.first_name_address} onChange={e => setFormData({...formData, first_name_address: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Nama Belakang Penerima</label><input type="text" required value={formData.last_name_address} onChange={e => setFormData({...formData, last_name_address: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" /></div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Label Alamat (Rumah/Kantor)</label>
                <select value={formData.location_type} onChange={e => setFormData({...formData, location_type: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none bg-white">
                  <option value="home">Rumah</option><option value="office">Kantor</option><option value="other">Lainnya</option>
                </select>
              </div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Alamat Lengkap (Jalan, RT/RW, Patokan)</label><textarea required rows={3} value={formData.address_location} onChange={e => setFormData({...formData, address_location: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none resize-none"></textarea></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Provinsi</label><input type="text" required value={formData.province} onChange={e => setFormData({...formData, province: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Kota / Kabupaten</label><input type="text" required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Kecamatan / Region</label><input type="text" required value={formData.region} onChange={e => setFormData({...formData, region: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Kode Pos</label><input type="text" required value={formData.postal_code} onChange={e => setFormData({...formData, postal_code: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gycora outline-none" /></div>
              </div>
              <div className="flex items-center gap-3 bg-emerald-50 p-4 rounded-lg border border-emerald-100 mt-4">
                <input type="checkbox" id="is_default" checked={formData.is_default} onChange={e => setFormData({...formData, is_default: e.target.checked})} className="w-5 h-5 text-gycora rounded focus:ring-gycora accent-gycora cursor-pointer" />
                <label htmlFor="is_default" className="text-sm font-bold text-emerald-800 cursor-pointer select-none">Jadikan sebagai alamat utama</label>
              </div>
              <div className="pt-6 flex justify-end gap-3 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-full transition-colors">Batal</button>
                <button type="submit" className="px-6 py-2.5 text-sm font-bold text-white bg-gray-900 hover:bg-black rounded-full shadow-lg transition-colors">{editingId ? "Simpan Perubahan" : "Simpan Alamat"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}