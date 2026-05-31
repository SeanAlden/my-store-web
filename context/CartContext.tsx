/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  gross_amount: number;
  product: {
    name: string;
    price: number;
    image_url: string;
    sku: string;
  };
}

interface CartContextType {
  cartItems: CartItem[];
  fetchCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  cartTotalItems: number;
  cartSubtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fungsi untuk menarik data terbaru dari Golang API
  const fetchCart = async () => {
    const token = localStorage.getItem("user_token");
    if (!token) return; // Jangan fetch jika belum login

    try {
      const res = await fetch("http://localhost:8080/api/carts", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCartItems(data || []);
      }
    } catch (error) {
      console.error("Gagal mengambil data keranjang:", error);
    }
  };

  // Otomatis tarik data keranjang saat web pertama kali dimuat
  useEffect(() => {
    fetchCart();
  }, []);

  const cartTotalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((total, item) => total + item.gross_amount, 0);

  return (
    <CartContext.Provider value={{ cartItems, fetchCart, isCartOpen, setIsCartOpen, cartTotalItems, cartSubtotal }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook agar mudah digunakan di komponen lain
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus digunakan di dalam CartProvider");
  return context;
};