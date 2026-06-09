"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/components/AdminContext";
import Link from "next/link";

export default function AdminDashboard() {
  const router = useRouter();
  const { isAdmin, adminLogout, getStats } = useAdmin();
  const stats = getStats();

  useEffect(() => {
    if (!isAdmin) {
      router.push("/admin/login");
    }
  }, [isAdmin, router]);

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto px-6 py-12 max-w-7xl">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-white mb-2">Dashboard Quản Lý</h2>
        <p className="text-gray-400">Tổng quan hệ thống bán xe hơi</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-xl p-6 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-300 text-sm font-semibold">Tổng Doanh Thu</h3>
            <span className="text-3xl">💰</span>
          </div>
          <p className="text-4xl font-bold text-green-400">
            {(stats.totalSales / 1000000000).toFixed(1)}Tỷ
          </p>
          <p className="text-green-300/60 text-xs mt-2">Từ tất cả đơn hàng</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-6 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-300 text-sm font-semibold">Tổng Đơn Hàng</h3>
            <span className="text-3xl">📦</span>
          </div>
          <p className="text-4xl font-bold text-blue-400">{stats.totalOrders}</p>
          <p className="text-blue-300/60 text-xs mt-2">Đơn hàng đã đặt</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-xl p-6 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-300 text-sm font-semibold">Tổng Sản Phẩm</h3>
            <span className="text-3xl">🚗</span>
          </div>
          <p className="text-4xl font-bold text-purple-400">{stats.totalCars}</p>
          <p className="text-purple-300/60 text-xs mt-2">Xe đang bán</p>
        </div>
      </div>

      {/* Menu Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Link href="/admin/products" className="group">
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-600/10 border border-indigo-500/20 hover:border-indigo-500/50 rounded-xl p-8 transition duration-300 group-hover:shadow-xl group-hover:shadow-indigo-500/20">
            <div className="text-5xl mb-4 group-hover:scale-110 transition">🚗</div>
            <h3 className="text-lg font-bold text-white mb-2">Quản Lý Xe</h3>
            <p className="text-gray-400 text-sm">Thêm, sửa, xóa xe hơi</p>
          </div>
        </Link>

        <Link href="/admin/orders" className="group">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-600/10 border border-blue-500/20 hover:border-blue-500/50 rounded-xl p-8 transition duration-300 group-hover:shadow-xl group-hover:shadow-blue-500/20">
            <div className="text-5xl mb-4 group-hover:scale-110 transition">📦</div>
            <h3 className="text-lg font-bold text-white mb-2">Quản Lý Đơn Hàng</h3>
            <p className="text-gray-400 text-sm">Xem & cập nhật đơn hàng</p>
          </div>
        </Link>

        <Link href="/admin/users" className="group">
          <div className="bg-gradient-to-br from-pink-500/10 to-rose-600/10 border border-pink-500/20 hover:border-pink-500/50 rounded-xl p-8 transition duration-300 group-hover:shadow-xl group-hover:shadow-pink-500/20">
            <div className="text-5xl mb-4 group-hover:scale-110 transition">👥</div>
            <h3 className="text-lg font-bold text-white mb-2">Quản Lý Người Dùng</h3>
            <p className="text-gray-400 text-sm">Xem danh sách khách hàng</p>
          </div>
        </Link>

        <button
          onClick={() => {
            adminLogout();
            router.push("/admin/login");
          }}
          className="group"
        >
          <div className="bg-gradient-to-br from-red-500/10 to-orange-600/10 border border-red-500/20 hover:border-red-500/50 rounded-xl p-8 transition duration-300 group-hover:shadow-xl group-hover:shadow-red-500/20 cursor-pointer">
            <div className="text-5xl mb-4 group-hover:scale-110 transition">🚪</div>
            <h3 className="text-lg font-bold text-white mb-2">Đăng Xuất</h3>
            <p className="text-gray-400 text-sm">Thoát khỏi admin</p>
          </div>
        </button>
      </div>
    </div>
  );
}
