"use client";
import { useState, useEffect } from "react";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  qty: number;
};

export function useCart(storeKey: string) {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load giỏ hàng từ localStorage khi vào trang
  useEffect(() => {
    const savedCart = localStorage.getItem(storeKey);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [storeKey]);

  // Lưu giỏ hàng vào localStorage mỗi khi thay đổi
  useEffect(() => {
    localStorage.setItem(storeKey, JSON.stringify(cart));
  }, [cart, storeKey]);

  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p,
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const decreaseQty = (id: number) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
        .filter((p) => p.qty > 0),
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return { cart, addToCart, decreaseQty, clearCart, total };
}
