"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/app/components/CartContext";
import { useAuth } from "@/app/components/AuthContext";

interface Order {
  id: string;
  total: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    paymentMethod: string;
  };
  date: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | string;
  items: any[];
}

const loadLocalOrders = (email?: string): Order[] => {
  if (!email || typeof window === 'undefined') {
    return [];
  }

  try {
    const saved = localStorage.getItem('webcar_orders');
    if (!saved) {
      return [];
    }
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((order) => order?.customerInfo?.email === email);
  } catch (error) {
    console.warn('Không thể đọc đơn hàng từ localStorage', error);
    return [];
  }
};

export default function OrdersPage() {
  const { state } = useCart();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>(state.orders);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.email) {
        setOrders(state.orders);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`);
        if (res.ok) {
          const data = await res.json();
          const localOrders = loadLocalOrders(user.email);
          const mergedOrders = [
            ...data,
            ...localOrders.filter(
              (localOrder) => !data.some((order: Order) => order.id === localOrder.id)
            ),
          ];
          setOrders(mergedOrders);
        } else {
          setOrders(loadLocalOrders(user.email));
        }
      } catch (err) {
        console.warn('Không thể tải đơn hàng từ API', err);
        setOrders(loadLocalOrders(user.email));
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user?.email, state.orders]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Chờ Xác Nhận";
      case "confirmed":
        return "Đã Xác Nhận";
      case "shipped":
        return "Đang Giao Hàng";
      case "delivered":
        return "Đã Giao Hàng";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Đang tải đơn hàng...</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-12">Đơn Hàng Của Tôi</h1>
          <div className="text-center">
            <p className="text-gray-600 mb-4">Bạn chưa có đơn hàng nào.</p>
            <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Mua Sắm Ngay
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12">Đơn Hàng Của Tôi</h1>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Đơn hàng #{order.id}
                  </h2>
                  <p className="text-gray-600">{formatDate(order.date)}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {getStatusText(order.status)}
                  </span>
                  <p className="text-2xl font-bold text-blue-600 mt-2">
                    {formatPrice(order.total)}
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Sản phẩm đã đặt:</h3>
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4">
                      <div className="relative h-16 w-16 overflow-hidden rounded">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          {item.brand} - {item.year} - Số lượng: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <h3 className="font-semibold mb-3">Thông tin giao hàng:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Người nhận:</p>
                    <p className="font-medium">{order.customerInfo.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Email:</p>
                    <p className="font-medium">{order.customerInfo.email}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Số điện thoại:</p>
                    <p className="font-medium">{order.customerInfo.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Địa chỉ:</p>
                    <p className="font-medium">{order.customerInfo.address}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-gray-600">Phương thức thanh toán:</p>
                    <p className="font-medium">{order.customerInfo.paymentMethod}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}