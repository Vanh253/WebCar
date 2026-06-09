"use client";

import Link from "next/link";
import { useCart } from "./CartContext";
import { useAuth } from "./AuthContext";

export default function Header() {
  const { state } = useCart();
  const { user, logout } = useAuth();
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-blue-700/95 backdrop-blur-xl shadow-lg border-b border-white/10">
      <nav className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">🚗</span>
          <div>
            <Link href="/" className="text-2xl font-extrabold tracking-tight text-white hover:text-blue-200">
              WebCar
            </Link>
            <p className="text-sm text-blue-100/80">Mua xe online nhanh chóng, an toàn</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-white/90">
          <Link href="/" className="rounded-full px-3 py-2 hover:bg-white/10 transition">
            Trang Chủ
          </Link>
          <Link href="/products" className="rounded-full px-3 py-2 hover:bg-white/10 transition">
            Xe Bán
          </Link>
          <Link href="/about" className="rounded-full px-3 py-2 hover:bg-white/10 transition">
            Về Chúng Tôi
          </Link>
          <Link href="/contact" className="rounded-full px-3 py-2 hover:bg-white/10 transition">
            Liên Hệ
          </Link>
          <Link href="/orders" className="rounded-full px-3 py-2 hover:bg-white/10 transition">
            Đơn Hàng
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/cart"
            className="relative rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20 transition"
          >
            🛒 Giỏ Hàng
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white">
              <Link href="/profile" className="text-sm font-semibold hover:text-blue-200 transition">
                👤 {user.fullName}
              </Link>
              <button
                onClick={logout}
                className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold transition hover:bg-red-600"
              >
                Đăng Xuất
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/auth/login"
                className="rounded-full bg-white text-blue-700 px-4 py-2 text-sm font-semibold hover:bg-blue-50 transition"
              >
                Đăng Nhập
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-full bg-yellow-400 text-blue-900 px-4 py-2 text-sm font-semibold hover:bg-yellow-300 transition"
              >
                Đăng Ký
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
