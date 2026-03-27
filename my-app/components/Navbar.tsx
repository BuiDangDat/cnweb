"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-gray-100 to-white shadow">
      <div className="container mx-auto px-6 flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/">
          <div className="text-blue-500 font-bold text-2xl">beFood</div>
        </Link>

        {/* Search bar */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Tìm món ăn hoặc nhà hàng"
            className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* User section */}
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Xin chào, {user.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Đăng xuất
            </button>
            <div className="w-10 h-10 flex items-center justify-center bg-yellow-400 rounded-full text-white font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        ) : (
          <div className="flex gap-4 items-center">
            <a href="/login" className="text-blue-600">
              Đăng nhập
            </a>
            <a href="/register" className="text-blue-600">
              Đăng ký
            </a>
            <div className="w-10 h-10 flex items-center justify-center bg-yellow-400 rounded-full text-white font-bold">
              ?
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
