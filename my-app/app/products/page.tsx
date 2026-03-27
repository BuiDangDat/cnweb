"use client";
import { useEffect, useState } from "react";
import { getProducts } from "@/lib/api";
import FoodCard from "@/components/FoodCard";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Danh sách món ăn</h1>
      <div className="grid grid-cols-3 gap-6">
        {products.map((p) => (
          <FoodCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
