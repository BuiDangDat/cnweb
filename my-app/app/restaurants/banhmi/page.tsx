"use client";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";

export default function BanhMiPage() {
  const router = useRouter();
  const { cart, addToCart, decreaseQty, total } = useCart("cart_banhmi");

  const menu = [
    {
      id: 1,
      name: "Bánh mì Hội An",
      desc: "Hoi An style",
      price: 25000,
      img: "/images/13.png",
    },
    {
      id: 2,
      name: "Bánh mì truyền thống",
      desc: "Traditional style",
      price: 22000,
      img: "/images/14.png",
    },
    {
      id: 3,
      name: "Bánh mì bò băm",
      desc: "Minced beef",
      price: 25000,
      img: "/images/15.png",
    },
    {
      id: 4,
      name: "Bánh mì gà chọi",
      desc: "Grilled gamefowl",
      price: 30000,
      img: "/images/16.png",
    },
    {
      id: 5,
      name: "Bánh mì cay Hải Phòng",
      desc: "Spicy Hai Phong style",
      price: 4000,
      img: "/images/17.png",
    },
    {
      id: 6,
      name: "Bánh mì cay Hải Phòng ruốc",
      desc: "Spicy Hai Phong style",
      price: 5000,
      img: "/images/18.png",
    },
    {
      id: 7,
      name: "Bánh mì chả cá Vũng Tàu",
      desc: "Grilled chopped fish",
      price: 30000,
      img: "/images/19.png",
    },
    {
      id: 8,
      name: "Bánh mì gà quay ngũ vị",
      desc: "Roasted chicken",
      price: 30000,
      img: "/images/20.png",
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
          <h1 className="text-2xl font-bold mb-4">Bánh Mì</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menu.map((item) => (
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
