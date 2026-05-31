/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useCart } from "@/context/CartContext";

interface Address {
  id: number;
  receiver: { full_name: string };
  details: { location: string; city: string; province: string; postal_code: string; type: string };
  is_default: boolean;
}

interface ShippingRate {
  courier_name: string;
  courier_service_name: string;
  price: number;
  duration: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const { cartItems, cartSubtotal } = useCart();

  // States
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  
  const [shippingRates, setShippingRates] = useState<ShippingRate[]>([]);
  const [selectedRate, setSelectedRate] = useState<ShippingRate | null>(null);
  const [isLoadingRates, setIsLoadingRates] = useState(false);

  const [deliveryType, setDeliveryType] = useState("later"); // now, later, scheduled
  const [pointsInput, setPointsInput] = useState<number | "">("");
  
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("user_token");
    const storedUser = localStorage.getItem("user_data");

    if (!token || !storedUser) {
      router.push("/login");
      return;
    }

    setUserData(JSON.parse(storedUser));
    fetchAddresses(token);
  }, [router]);

  // Jika keranjang kosong saat masuk halaman ini, tendang balik ke products
  useEffect(() => {
    if (isClient && cartItems.length === 0) {
      Swal.fire("Keranjang Kosong", "Silakan pilih produk terlebih dahulu", "warning").then(() => {
        router.push("/products");
      });
    }
  }, [isClient, cartItems, router]);

  // Fetch Buku Alamat
  const fetchAddresses = async (token: string) => {
    try {
      const res = await fetch("http://localhost:8080/api/addresses", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setAddresses(data || []);
        // Auto-select alamat utama (default) jika ada
        const defaultAddr = data.find((a: Address) => a.is_default);
        if (defaultAddr) setSelectedAddressId(defaultAddr.id);
        else if (data.length > 0) setSelectedAddressId(data[0].id);
      }
    } catch (error) {
      console.error("Gagal memuat alamat", error);
    }
  };

  // Fetch Ongkos Kirim (Biteship Mock) setiap kali alamat berubah
  useEffect(() => {
    if (!selectedAddressId || cartItems.length === 0) return;

    const fetchRates = async () => {
      setIsLoadingRates(true);
      setSelectedRate(null);
      const token = localStorage.getItem("user_token");
      const cartIds = cartItems.map(item => item.id);

      try {
        const res = await fetch("http://localhost:8080/api/shipping-rates", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            address_id: selectedAddressId,
            cart_ids: cartIds,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setShippingRates(data.pricing);
            if (data.pricing.length > 0) {
              setSelectedRate(data.pricing[0]); // Auto-select kurir pertama
            }
          }
        }
      } catch (error) {
        console.error("Gagal menghitung ongkir", error);
      } finally {
        setIsLoadingRates(false);
      }
    };

    fetchRates();
  }, [selectedAddressId, cartItems]);

  // Kalkulasi Keuangan
  const userPoints = userData?.point || 0;
  // Pastikan poin yang dipakai tidak melebihi poin yang dimiliki ATAU total tagihan
  const maxUsablePoints = Math.min(userPoints, Math.floor(cartSubtotal / 1000));
  const validPointsUsed = Math.min(Number(pointsInput) || 0, maxUsablePoints);
  const pointDiscount = validPointsUsed * 1000;
  
  const shippingCost = selectedRate ? selectedRate.price : 0;
  const grandTotal = cartSubtotal + shippingCost - pointDiscount;

  // Handler Submit Checkout
  const handleProcessPayment = async () => {
    if (!selectedAddressId) {
      return Swal.fire("Alamat Diperlukan", "Pilih alamat pengiriman terlebih dahulu", "error");
    }
    if (!selectedRate) {
      return Swal.fire("Kurir Diperlukan", "Pilih metode pengiriman", "error");
    }

    setIsProcessing(true);
    const token = localStorage.getItem("user_token");
    const cartIds = cartItems.map(item => item.id);

    const payload = {
      address_id: selectedAddressId,
      shipping_method: "biteship", // Karena kita pakai mock courier
      use_points: validPointsUsed,
      cart_ids: cartIds,
      shipping_cost: selectedRate.price,
      courier_company: selectedRate.courier_name,
      courier_type: selectedRate.courier_service_name,
      delivery_type: deliveryType,
      promo_code: "", // Kosongkan dulu untuk MVP ini
    };

    try {
      const res = await fetch("http://localhost:8080/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect ke URL Mock Xendit yang diberikan Golang
        window.location.href = data.checkout_url;
      } else {
        Swal.fire("Checkout Gagal", data.message || "Terjadi kesalahan sistem", "error");
        setIsProcessing(false);
      }
    } catch (error) {
      Swal.fire("Error", "Gagal terhubung ke server", "error");
      setIsProcessing(false);
    }
  };

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(angka);
  };

  if (!isClient || cartItems.length === 0) return <div className="min-h-screen bg-gray-50 flex justify-center items-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gycora"></div></div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Checkout</h1>
          <p className="text-gray-500 mt-1">Selesaikan pesanan Anda dengan aman.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* KOLOM KIRI: FORM PENGISIAN */}
          <div className="w-full lg:w-2/3 space-y-6">
            
            {/* 1. Alamat Pengiriman */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="bg-gycora text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span> 
                Alamat Pengiriman
              </h2>
              
              {addresses.length === 0 ? (
                <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-xl">
                  <p className="text-gray-500 mb-4">Anda belum memiliki alamat.</p>
                  <button onClick={() => router.push('/profile')} className="px-6 py-2 bg-gray-900 text-white rounded-full text-sm font-bold">Tambah Alamat</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`cursor-pointer relative p-4 rounded-xl border-2 transition-all ${selectedAddressId === addr.id ? 'border-gycora bg-emerald-50/20' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      {addr.is_default && <span className="absolute top-3 right-3 text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded">Utama</span>}
                      <h3 className="font-bold text-gray-900">{addr.receiver.full_name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{addr.details.location}, {addr.details.city}</p>
                      <p className="text-xs text-gray-500 mt-1">{addr.details.postal_code}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Metode Pengiriman (Kurir) */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="bg-gycora text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span> 
                Opsi Pengiriman
              </h2>
              
              {isLoadingRates ? (
                <p className="text-sm text-gray-500 animate-pulse">Menghitung ongkos kirim terbaik untuk Anda...</p>
              ) : !selectedAddressId ? (
                <p className="text-sm text-gray-500 italic">Pilih alamat pengiriman terlebih dahulu.</p>
              ) : shippingRates.length === 0 ? (
                <p className="text-sm text-red-500">Kurir tidak tersedia untuk wilayah ini.</p>
              ) : (
                <div className="space-y-3">
                  {shippingRates.map((rate, idx) => (
                    <label key={idx} className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${selectedRate?.courier_service_name === rate.courier_service_name ? 'border-gycora ring-1 ring-gycora bg-emerald-50/10' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <div className="flex items-center gap-4">
                        <input 
                          type="radio" 
                          name="courier" 
                          checked={selectedRate?.courier_service_name === rate.courier_service_name}
                          onChange={() => setSelectedRate(rate)}
                          className="w-4 h-4 text-gycora focus:ring-gycora"
                        />
                        <div>
                          <p className="font-bold text-gray-900">{rate.courier_name} - {rate.courier_service_name}</p>
                          <p className="text-xs text-gray-500">Estimasi tiba: {rate.duration}</p>
                        </div>
                      </div>
                      <span className="font-bold text-gycora">{formatRupiah(rate.price)}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Waktu Pengiriman */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="bg-gycora text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span> 
                Waktu Pengiriman
              </h2>
              <div className="flex flex-wrap gap-4">
                <label className={`flex-1 min-w-[120px] text-center p-3 border rounded-xl cursor-pointer font-semibold text-sm ${deliveryType === 'later' ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}>
                  <input type="radio" name="deliveryTime" className="hidden" checked={deliveryType === 'later'} onChange={() => setDeliveryType('later')} />
                  Reguler (Secepatnya)
                </label>
                <label className={`flex-1 min-w-[120px] text-center p-3 border rounded-xl cursor-pointer font-semibold text-sm ${deliveryType === 'scheduled' ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}>
                  <input type="radio" name="deliveryTime" className="hidden" checked={deliveryType === 'scheduled'} onChange={() => setDeliveryType('scheduled')} />
                  Jadwalkan Waktu
                </label>
              </div>
            </div>

          </div>

          {/* KOLOM KANAN: RINGKASAN PESANAN */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Ringkasan Pesanan</h2>
              
              {/* Item Keranjang */}
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden shrink-0">
                        <img src={item.product.image_url} alt="product" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-gray-500">{item.quantity} x {formatRupiah(item.product.price)}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold">{formatRupiah(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              {/* Gycora Points */}
              <div className="border-t border-b border-gray-100 py-6 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-900 text-sm">Pakai Gycora Points</h3>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    Sisa: {userPoints} Pts
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-3">Maksimal poin yang bisa dipakai: {maxUsablePoints}</p>
                <div className="flex items-center gap-2">
                  <input 
                    type="number" 
                    min="0" 
                    max={maxUsablePoints}
                    value={pointsInput}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (isNaN(val)) setPointsInput("");
                      else if (val > maxUsablePoints) setPointsInput(maxUsablePoints);
                      else setPointsInput(val);
                    }}
                    placeholder="0"
                    className="w-full p-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-1 focus:ring-gycora"
                  />
                  <button 
                    onClick={() => setPointsInput(maxUsablePoints)}
                    className="px-3 py-2 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap transition-colors"
                  >
                    Max
                  </button>
                </div>
              </div>

              {/* Kalkulasi */}
              <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <p>Subtotal ({cartItems.length} barang)</p>
                  <p className="font-medium text-gray-900">{formatRupiah(cartSubtotal)}</p>
                </div>
                <div className="flex justify-between">
                  <p>Ongkos Kirim</p>
                  <p className="font-medium text-gray-900">{shippingCost > 0 ? formatRupiah(shippingCost) : '-'}</p>
                </div>
                {pointDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <p>Diskon Poin</p>
                    <p className="font-bold">-{formatRupiah(pointDiscount)}</p>
                  </div>
                )}
              </div>

              {/* Grand Total */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-500">Total Tagihan</p>
                    <p className="text-xs text-gray-400 mt-0.5">Sudah termasuk PPN 11%</p>
                  </div>
                  <p className="text-2xl font-extrabold text-gycora-dark">{formatRupiah(grandTotal)}</p>
                </div>
              </div>

              {/* Tombol Bayar */}
              <button 
                onClick={handleProcessPayment}
                disabled={isProcessing || !selectedAddressId || !selectedRate}
                className={`w-full py-4 rounded-full font-bold text-white shadow-xl transition-all flex justify-center items-center gap-2 ${
                  (isProcessing || !selectedAddressId || !selectedRate) 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gray-900 hover:bg-black hover:-translate-y-0.5'
                }`}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Memproses...
                  </>
                ) : (
                  "Bayar Sekarang"
                )}
              </button>

              {/* Secure Payment Note */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                Pembayaran diamankan oleh enkripsi 256-bit
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}