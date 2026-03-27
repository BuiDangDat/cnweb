"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  qty: number;
};

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [address, setAddress] = useState("59 Khương Trung, Thanh Xuân, Hà Nội");
  const [note, setNote] = useState("");
  const [doorDelivery, setDoorDelivery] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("VNPAY-QR");

  // Lấy giỏ hàng từ query string
  useEffect(() => {
    const cartData = searchParams.get("cart");
    if (cartData) {
      try {
        setCart(JSON.parse(decodeURIComponent(cartData)));
      } catch (err) {
        console.error("Lỗi parse giỏ hàng:", err);
      }
    }
  }, [searchParams]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const fee = doorDelivery ? 5000 : 21000; // ví dụ phí giao hàng
  const total = subtotal + fee;

  // Hàm gọi backend khi thanh toán
  const handleCheckout = async () => {
    // Tạm thời ghi chú đoạn gọi API vì chưa có backend
    /*
  try {
    const res = await fetch("https://api.partner.com/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer YOUR_TOKEN_HERE",
      },
      body: JSON.stringify({
        userId: 123,
        address,
        note,
        paymentMethod,
        items: cart,
        total,
      }),
    });

    if (!res.ok) throw new Error("Lỗi khi thanh toán");
    const data = await res.json();
    console.log("Checkout thành công:", data);
  } catch (err) {
    console.error(err);
    alert("Có lỗi xảy ra khi thanh toán!");
    return;
  }
  */

    // ✅ Lưu đơn hàng vào localStorage
    const order = {
      id: Date.now(),
      items: cart,
      total,
      address,
      note,
      paymentMethod,
      createdAt: new Date().toLocaleString("vi-VN"),
    };

    const existing = JSON.parse(localStorage.getItem("orders") || "[]");
    existing.push(order);
    localStorage.setItem("orders", JSON.stringify(existing));

    alert("Đơn hàng đã được đặt thành công!");
  };

  return (
    <div className="container mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cột trái: thông tin giao hàng + đơn hàng */}
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Thanh toán đơn hàng</h1>

        {/* Địa chỉ giao hàng */}
        <div className="border rounded p-4 bg-white shadow">
          <h2 className="font-semibold mb-2">Giao tới</h2>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <textarea
            placeholder="Ghi chú cho tài xế (vd: gọi trước khi giao)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full border rounded px-3 py-2 mt-3"
          />
          <label className="flex items-center gap-2 mt-3">
            <input
              type="checkbox"
              checked={doorDelivery}
              onChange={() => setDoorDelivery(!doorDelivery)}
            />
            Giao hàng tận cửa chỉ với 5.000đ
          </label>
        </div>

        {/* Đơn hàng */}
        <div className="border rounded p-4 bg-white shadow">
          <h2 className="font-semibold mb-2">Đơn hàng ({cart.length})</h2>
          {cart.length === 0 ? (
            <p className="text-gray-500">
              Giỏ hàng trống, vui lòng quay lại chọn món.
            </p>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between border-b pb-2"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.qty} x {item.price.toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                  <span className="font-semibold text-yellow-600">
                    {(item.qty * item.price).toLocaleString("vi-VN")}đ
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Cột phải: thanh toán */}
      <div className="space-y-6">
        <div className="border rounded p-4 bg-white shadow">
          <h2 className="font-semibold mb-2">Hình thức thanh toán & ưu đãi</h2>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="VNPAY-QR">VNPAY-QR</option>
            <option value="Momo">Momo</option>
            <option value="Tiền mặt">Tiền mặt</option>
          </select>
          <button className="mt-3 w-full bg-gray-200 py-2 rounded">
            Chọn mã khuyến mãi
          </button>
        </div>

        <div className="border rounded p-4 bg-white shadow">
          <h2 className="font-semibold mb-2">Thanh toán</h2>
          <p className="flex justify-between">
            <span>Tạm tính</span>
            <span>{subtotal.toLocaleString("vi-VN")}đ</span>
          </p>
          <p className="flex justify-between">
            <span>Phí áp dụng</span>
            <span>{fee.toLocaleString("vi-VN")}đ</span>
          </p>
          <p className="flex justify-between font-bold text-lg mt-2">
            <span>Tổng cộng</span>
            <span>{total.toLocaleString("vi-VN")}đ</span>
          </p>
          <button
            className="mt-4 w-full bg-yellow-500 text-white py-2 rounded"
            onClick={handleCheckout}
          >
            Đặt món
          </button>
        </div>
      </div>
    </div>
  );
}
