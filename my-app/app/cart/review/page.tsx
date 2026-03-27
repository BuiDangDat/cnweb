"use client";
import { useEffect, useState } from "react";

export default function ReviewOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // Tạm thời ghi chú đoạn gọi API lại vì chưa có backend
    /*
    const fetchOrders = async () => {
      try {
        const res = await fetch("https://api.partner.com/orders", {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer YOUR_TOKEN_HERE",
          },
        });
        if (!res.ok) throw new Error("Lỗi khi lấy đơn hàng");
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrders();
    */

    // ✅ Tạm thời đọc từ localStorage để test
    const saved = localStorage.getItem("orders");
    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Các đơn hàng đã đặt</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">Bạn chưa có đơn hàng nào.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="border rounded p-4 bg-white shadow">
              <h2 className="font-semibold mb-2">Đơn hàng #{order.id}</h2>
              <ul className="space-y-2">
                {order.items.map((item: any) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.name} x {item.qty}
                    </span>
                    <span>
                      {(item.qty * item.price).toLocaleString("vi-VN")}đ
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-bold">
                Tổng cộng: {order.total.toLocaleString("vi-VN")}đ
              </p>
              <p className="text-sm text-gray-500">
                Địa chỉ: {order.address} | Thanh toán: {order.paymentMethod}
              </p>
              {order.note && (
                <p className="text-sm italic">Ghi chú: {order.note}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
