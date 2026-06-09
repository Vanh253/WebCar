"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

export default function ProfilePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileSummary, setProfileSummary] = useState<{ orderCount: number; totalSpent: number } | null>(null);
  const [userInfo, setUserInfo] = useState<{ phone?: string; address?: string } | null>(null);
  const [editing, setEditing] = useState(false);

const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",
  address: "",
});
  useEffect(() => {
    if (!user) {
      router.replace("/auth/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`);
        if (res.ok) {
          const data = await res.json();

          // Map createdAt → date cho khớp Order interface
          const apiOrders: Order[] = data.map((o: any) => ({
            id: String(o.id),
            total: o.total,
            status: o.status,
            date: o.createdAt,
            items: o.items || [],
            customerInfo: {
              name: o.customerInfo?.name || "",
              email: o.customerInfo?.email || "",
              phone: o.customerInfo?.phone || "",
              address: o.customerInfo?.address || "",
              paymentMethod: o.paymentMethod || "",
            },
          }));

          const localOrders = loadLocalOrders(user.email);
          const mergedOrders = [
            ...apiOrders,
            ...localOrders.filter(
              (localOrder) => !apiOrders.some((order) => order.id === localOrder.id)
            ),
          ];
          setOrders(mergedOrders);
          return;
        }

        setOrders(loadLocalOrders(user.email));
      } catch (error) {
        console.warn("Không thể tải đơn hàng từ API", error);
        setOrders(loadLocalOrders(user.email));
      } finally {
        setLoading(false);
      }
    };

    const fetchProfileSummary = async () => {
      try {
        const res = await fetch(`/api/users/summary?email=${encodeURIComponent(user.email)}`);
        if (res.ok) {
          const data = await res.json();
          setProfileSummary({
            orderCount: data.summary?.OrderCount ?? 0,
            totalSpent: data.summary?.TotalSpent ?? 0,
          });
          setUserInfo({
            phone: data.user?.Phone ?? '',
            address: data.user?.Address ?? '',
          });
          setFormData({
          fullName: data.user?.FullName ?? "",
          email: data.user?.Email ?? "",
          phone: data.user?.Phone ?? "",
          address: data.user?.Address ?? "",
        });
        }
      } catch (error) {
        console.warn('Không thể tải thông tin người dùng', error);
      }
    };

    fetchOrders();
    fetchProfileSummary();
  }, [user, router]);

  if (!user) {
    return null;
  }

  const userOrders = orders;
  const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = userOrders.length;
  const handleSave = async () => {
  const res = await fetch("/api/users/update", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (res.ok) {
  setUserInfo({
    phone: formData.phone,
    address: formData.address,
  });

  alert("Cập nhật thành công");
  setEditing(false);
} else {
    alert("Cập nhật thất bại");
  }
};

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-gray-600">Đang tải thông tin cá nhân...</div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-blue-600 font-semibold">
                Hồ Sơ Khách Hàng
              </p>
              <h1 className="mt-4 text-4xl font-bold text-slate-900">
                Xin chào, {formData.fullName}
              </h1>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Quản lý thông tin, xem lịch sử đơn hàng và tiếp tục mua sắm ngay.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-blue-600 px-5 py-4 text-white shadow-lg">
                <p className="text-sm uppercase tracking-[0.16em] text-blue-100/80">
                  Tổng đơn hàng
                </p>
                <p className="mt-4 text-3xl font-bold">{profileSummary?.orderCount ?? totalOrders}</p>
              </div>
              <div className="rounded-3xl bg-slate-100 px-5 py-4 text-slate-900 shadow-lg">
                <p className="text-sm uppercase tracking-[0.16em] text-slate-500">
                  Tổng chi tiêu
                </p>
                <p className="mt-4 text-3xl font-bold">{formatPrice(profileSummary?.totalSpent ?? totalSpent)}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-slate-900">Thông tin tài khoản</h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Họ và Tên</p>
                  {
editing ? (
  <input
    value={formData.fullName}
    onChange={(e) =>
      setFormData({
        ...formData,
        fullName: e.target.value,
      })
    }
    className="mt-2 w-full border rounded-lg p-2"
  />
) : (
  <p className="mt-2 font-medium text-slate-900">
    {formData.fullName}
  </p>
)
}
                </div>
                
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="mt-2 font-medium text-slate-900">{user.email}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Số điện thoại</p>
                  {
editing ? (
  <input
    value={formData.phone}
    onChange={(e) =>
      setFormData({
        ...formData,
        phone: e.target.value,
      })
    }
    className="mt-2 w-full border rounded-lg p-2"
  />
) : (
  <p className="mt-2 font-medium text-slate-900">
    {formData.phone || "Chưa cập nhật"}
  </p>
)
}
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Địa chỉ</p>
                  {
editing ? (
  <input
    value={formData.address}
    onChange={(e) =>
      setFormData({
        ...formData,
        address: e.target.value,
      })
    }
    className="mt-2 w-full border rounded-lg p-2"
  />
) : (
  <p className="mt-2 font-medium text-slate-900">
    {formData.address || "Chưa cập nhật"}
  </p>
)
}
                </div>
              </div>
              <div className="mt-6 flex gap-3">
  {!editing ? (
    <button
      onClick={() => setEditing(true)}
      className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      Chỉnh sửa
    </button>
  ) : (
    <>
      <button
        onClick={handleSave}
        className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
      >
        Lưu
      </button>

      <button
        onClick={() => setEditing(false)}
        className="rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
      >
        Hủy
      </button>
    </>
  )}
</div>
            </section>

            <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Nâng cấp trải nghiệm</h2>
              <p className="mt-4 text-slate-600">
                Xem chi tiết đơn hàng của bạn, kiểm tra trạng thái và tiếp tục mua sắm cùng WebCar.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  href="/products"
                  className="block rounded-2xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Khám phá xe mới
                </Link>
                <Link
                  href="/orders"
                  className="block rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
                >
                  Xem tất cả đơn hàng
                </Link>
              </div>
            </aside>
          </div>

          <div className="mt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Lịch sử đặt hàng</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Hiển thị các đơn đã đặt bởi email của bạn.
                </p>
              </div>
              <Link
                href="/products"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Mua thêm xe mới
              </Link>
            </div>

            {userOrders.length === 0 ? (
              <div className="mt-8 rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center">
                <p className="text-lg font-semibold text-slate-900">Bạn chưa có đơn hàng nào.</p>
                <p className="mt-3 text-slate-600">Bắt đầu mua sắm và lưu lại hành trình sở hữu xe mới.</p>
                <Link
                  href="/products"
                  className="mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Xem xe mới
                </Link>
              </div>
            ) : (
              <div className="mt-8 space-y-4">
                {userOrders.map((order) => (
                  <div key={order.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="text-sm text-slate-500">Mã đơn hàng</p>
                        <p className="mt-2 text-lg font-semibold text-slate-900">#{order.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Ngày đặt</p>
                        <p className="mt-2 font-medium text-slate-900">{formatDate(order.date)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Tổng tiền</p>
                        <p className="mt-2 text-lg font-semibold text-blue-600">{formatPrice(order.total)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Trạng thái</p>
                        <span className="mt-2 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                          {order.status === 'pending'
                            ? 'Chờ xác nhận'
                            : order.status === 'confirmed'
                              ? 'Đã xác nhận'
                              : order.status === 'shipped'
                                ? 'Đang giao'
                                : 'Đã giao'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <h3 className="text-sm font-semibold text-slate-900">Sản phẩm</h3>
                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        {order.items.map((item) => (
                          <div key={item.id} className="rounded-2xl bg-slate-50 p-4">
                            <p className="font-semibold text-slate-900">{item.name}</p>
                            <p className="mt-1 text-sm text-slate-600">{item.brand} • {item.year}</p>
                            <p className="mt-3 text-sm text-slate-600">Số lượng: {item.quantity}</p>
                            <p className="mt-2 text-sm font-semibold text-slate-900">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
