"use client";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";

export default function TrungNuongPage() {
  const router = useRouter();
  const { cart, addToCart, decreaseQty, total } = useCart("cart_trungnuong");

  // Nhóm 1: Trứng
  const menuTrung = [
    {
      id: 1,
      name: "Trứng gà nướng đặc sản Sài Gòn",
      desc: "Grilled chicken eggs, Saigon specialty",
      price: 20000,
      img: "/images/21.png",
    },
    {
      id: 2,
      name: "5 Trứng gà nướng đặc sản Sài Gòn",
      desc: "5 Grilled chicken eggs, Saigon specialty",
      price: 100000,
      img: "/images/22.png",
    },
    {
      id: 3,
      name: "Trứng vịt lộn",
      desc: "Fertilized duck egg",
      price: 20000,
      img: "/images/23.png",
    },
    {
      id: 4,
      name: "10 Trứng gà nướng đặc sản Sài Gòn",
      desc: "10 Grilled chicken eggs, Saigon specialty",
      price: 200000,
      img: "/images/22.png",
    },
    {
      id: 5,
      name: "5 Trứng vịt lộn",
      desc: "Combo 5 fertilized duck eggs",
      price: 100000,
      img: "/images/23.png",
    },
    {
      id: 6,
      name: "10 Trứng vịt lộn",
      desc: "Combo 10 fertilized duck eggs",
      price: 200000,
      img: "/images/23.png",
    },
  ];

  // Nhóm 2: Bánh mì
  const menuLapXuong = [
    {
      id: 7,
      name: "Xúc xích rán",
      desc: "",
      price: 20000,
      img: "/images/24.png",
    },
    {
      id: 8,
      name: "Xúc xích phô mai chiên giòn",
      desc: "",
      price: 25000,
      img: "/images/25.png",
    },
    {
      id: 9,
      name: "Lạp xưởng nướng đá",
      desc: "",
      price: 25000,
      img: "/images/26.png",
    },
  ];
  const menuNgo = [
    {
      id: 10,
      name: "Ngô ngọt luộc",
      desc: "",
      price: 15000,
      img: "/images/27.png",
    },
    {
      id: 11,
      name: "Ngô nếp luộc",
      desc: "",
      price: 15000,
      img: "/images/28.png",
    },
    {
      id: 12,
      name: "Ngô xào tép",
      desc: "",
      price: 25000,
      img: "/images/29.png",
    },
  ];
  const menuXoi = [
    {
      id: 13,
      name: "Xôi trứng - thịt kho",
      desc: "",
      price: 20000,
      img: "/images/30.png",
    },
    {
      id: 14,
      name: "Xôi pate xúc xích",
      desc: "",
      price: 25000,
      img: "/images/31.png",
    },
    {
      id: 15,
      name: "Xôi lạp xưởng bò khô",
      desc: "",
      price: 25000,
      img: "/images/32.png",
    },
  ];

  const saveCartToBackend = async () => {
    const cartData = encodeURIComponent(JSON.stringify(cart));
    // try {
    //   const res = await fetch("https://api.partner.com/cart", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: "Bearer YOUR_TOKEN_HERE",
    //     },
    //     body: JSON.stringify({ userId: 123, items: cart }),
    //   });
    //   if (!res.ok) throw new Error("Lỗi khi lưu giỏ hàng");
    //   const data = await res.json();
    //   console.log("Cart saved:", data);

    //   const cartData = encodeURIComponent(JSON.stringify(cart));
    router.push(`/cart/checkout?cart=${cartData}`);
    // } catch (err) {
    //   console.error(err);
    // }
  };

  return (
    <div className="container mx-auto px-6">
      <div className="flex items-start gap-6">
        {/* Menu bên trái */}
        <div className="flex-1">
          {/* Nhóm Trứng */}
          <h1 className="text-2xl font-bold mb-4">
            Trứng gà nướng - Trứng vịt lộn
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {menuTrung.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg shadow-sm p-3 flex flex-col"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-yellow-600 font-semibold">
                    {item.price.toLocaleString("vi-VN")}đ
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Nhóm Lạp xưởng */}
          <h1 className="text-2xl font-bold mb-4">
            Lạp xưởng nướng đá - Xúc xích
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuLapXuong.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg shadow-sm p-3 flex flex-col"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-yellow-600 font-semibold">
                    {item.price.toLocaleString("vi-VN")}đ
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            ))}
          </div>
          {/* Nhóm Ngô */}
          <h1 className="text-2xl font-bold mb-4">Ngô luộc - Ngô xào ngon</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuNgo.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg shadow-sm p-3 flex flex-col"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-yellow-600 font-semibold">
                    {item.price.toLocaleString("vi-VN")}đ
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            ))}
          </div>
          {/* Nhóm Xôi */}
          <h1 className="text-2xl font-bold mb-4">Xôi ngon</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuXoi.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg shadow-sm p-3 flex flex-col"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-yellow-600 font-semibold">
                    {item.price.toLocaleString("vi-VN")}đ
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Giỏ hàng bên phải */}
        <div className="border rounded p-4 bg-gray-50 w-64 h-fit sticky top-20">
          <h3 className="font-semibold mb-3">Giỏ hàng của tôi</h3>
          {cart.length === 0 ? (
            <p className="text-sm text-gray-500">Chưa có món nào</p>
          ) : (
            <ul className="space-y-2">
              {cart.map((item) => (
                <li key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      {item.qty} x {item.price.toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 py-1 bg-gray-300 rounded"
                    >
                      -
                    </button>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-2 py-1 bg-gray-300 rounded"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 font-semibold">
            Tổng số tiền: {total.toLocaleString("vi-VN")}đ
          </div>
          <button
            onClick={saveCartToBackend}
            className="mt-4 w-full bg-yellow-500 text-white py-2 rounded"
          >
            Xem đơn hàng
          </button>
        </div>
      </div>
    </div>
  );
}
