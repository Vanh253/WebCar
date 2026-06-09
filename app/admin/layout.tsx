import type { Metadata } from 'next'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Admin Dashboard - WebCar',
  description: 'Trang quản lý hệ thống',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900">
      <AdminHeaderClient />
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}

function AdminHeaderClient() {
  return (
    <header className="bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-900 text-white shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/admin/dashboard" className="flex items-center space-x-3 hover:opacity-80 transition">
          <span className="text-4xl">⚙️</span>
          <div>
            <h1 className="text-2xl font-bold">WebCar Admin</h1>
            <p className="text-xs text-purple-200">Quản lý hệ thống</p>
          </div>
        </Link>
        <nav className="flex space-x-8 items-center">
          <Link href="/admin/dashboard" className="hover:text-purple-300 transition font-medium">
            Dashboard
          </Link>
          <Link href="/admin/products" className="hover:text-purple-300 transition font-medium">
            Sản Phẩm
          </Link>
          <Link href="/admin/orders" className="hover:text-purple-300 transition font-medium">
            Đơn Hàng
          </Link>
          <Link href="/admin/users" className="hover:text-purple-300 transition font-medium">
            Người Dùng
          </Link>
          <Link href="/admin/reports" className="hover:text-purple-300 transition font-medium">
            Báo Cáo
          </Link>
        </nav>
      </div>
    </header>
  )
}
