"use client";
import RestaurantCard from "@/components/RestaurantCard";

export default function HomePage() {
  const restaurants = [
    {
      id: 1,
      name: "Royaltea - Trà sữa Hong Kong",
      address: "40 Thượng Đình, Phường Thượng Đình",
      distance: 0.1,
      rating: 4.2,
      reviews: 329,
      imageUrl: "/images/1.png",
    },
    {
      id: 2,
      name: "Đại Vương - Pizza & Spaghetti",
      address: "87 Khương Trung, Phường Khương Trung",
      distance: 0.1,
      rating: 4.8,
      reviews: 150,
      imageUrl: "/images/2.png",
    },
    {
      id: 3,
      name: "Bánh Mì",
      address: "25 Khương Trung, Phường Thanh Xuân",
      distance: 0.1,
      imageUrl: "/images/3.png",
      href: "/restaurants/banhmi",
    },
    {
      id: 4,
      name: "3Sisters Coffee & Tea",
      address: "49 Khương Trung, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/4.png",
    },
    {
      id: 5,
      name: "Trứng gà nướng, Xôi & Nước ép",
      address: "45 Khương Trung, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/5.png",
      href: "/restaurants/trungnuong",
    },
    {
      id: 6,
      name: "Trà chanh bụi phố",
      address: "56 Thượng Đình, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/6.png",
    },
    {
      id: 7,
      name: "Nhất Trung quán - Lẩu Thái Tomyum & lẩu ếch",
      address: "18 Thượng Đình, Phường Thanh Xuân",
      distance: 0.1,
      imageUrl: "/images/7.png",
    },
    {
      id: 8,
      name: "Chè Mộc phố - chè ngon & kem xôi",
      address: "2B ngõ 97 Khương Trung, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/8.png",
    },
    {
      id: 9,
      name: "Bánh xèo & Nem nướng Nha Trang",
      address: "95 Vũ Tông Phan, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/9.png",
      href: "/restaurants/banhxeo",
    },
    {
      id: 10,
      name: "Gà rán Mr Nam",
      address: "201 Khương Trung, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/10.png",
    },
    {
      id: 11,
      name: "Bún miến ngan",
      address: "15 Vũ Tông Phan, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/11.png",
      href: "/restaurants/bunmien",
    },
    {
      id: 12,
      name: "Bánh cuốn nóng & gà tần",
      address: "24 ngõ 72 Nguyễn Trãi, Phường Khương Trung",
      distance: 0.1,
      imageUrl: "/images/12.png",
    },
  ];

  return (
    <div className="container mx-auto px-6">
      <h1 className="text-2xl font-bold mb-6">Quán ngon quanh đây</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[35px]">
        {restaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </div>
  );
}
