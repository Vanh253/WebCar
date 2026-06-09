import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/app/components/CartContext'
import { AuthProvider } from '@/app/components/AuthContext'
import { AdminProvider } from '@/app/components/AdminContext'
import GlobalLayout from '@/app/components/GlobalLayout'

export const metadata: Metadata = {
  title: 'WebCar - Bán Ô Tô Trực Tuyến',
  description: 'Nền tảng bán ô tô uy tín hàng đầu Việt Nam',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className="flex flex-col min-h-screen">
        <AdminProvider>
          <AuthProvider>
            <CartProvider>
              <GlobalLayout>
                {children}
              </GlobalLayout>
            </CartProvider>
          </AuthProvider>
        </AdminProvider>
      </body>
    </html>
  )
}