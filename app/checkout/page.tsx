"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/components/CartContext";
import { useAuth } from "@/app/components/AuthContext";

interface Order {
  id: string;
  items: any[];
  total: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    paymentMethod: string;
  };
  date: string;
  status: "pending" | "confirmed" | "shipped" | "delivered";
}

export default function CheckoutPage() {
  const { state, dispatch } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "credit_card",
  });

  useEffect(() => {
    if (state.items.length === 0) {
      setRedirecting(true);
      router.push("/cart");
    }
  }, [router, state.items.length]);

  /* =========================
     AUTO-FILL FORM TỪ USER
  ========================= */
  useEffect(() => {
    if (!user) return;

    // Fill ngay name + email từ auth context
    setFormData((prev) => ({
      ...prev,
      name: prev.name || user.fullName || "",
      email: prev.email || user.email || "",
    }));

    // Fetch thêm phone + address từ DB
    const fetchUserDetails = async () => {
      try {
        const res = await fetch(
          `/api/users/summary?email=${encodeURIComponent(user.email)}`
        );
        if (!res.ok) return;
        const data = await res.json();

        setFormData((prev) => ({
          ...prev,
          phone: prev.phone || data.user?.Phone || "",
          address: prev.address || data.user?.Address || "",
        }));
      } catch (error) {
        console.warn("Không thể tải thông tin user", error);
      }
    };

    fetchUserDetails();
  }, [user]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      alert("Vui lòng điền đầy đủ thông tin mua hàng!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const orderPayload = {
      items: state.items,
      total: state.total,
      customerInfo: formData,
      paymentMethod: formData.paymentMethod,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      if (!res.ok) {
        throw new Error("Không thể lưu đơn hàng vào hệ thống");
      }

      const data = await res.json();

      if (!user?.email) {
        const order: Order = {
          id: data.orderId || `ORD-${Date.now()}`,
          items: state.items,
          total: state.total,
          customerInfo: formData,
          date: new Date().toISOString(),
          status: "pending",
        };
        dispatch({ type: "PLACE_ORDER", payload: order });
      }

      dispatch({ type: "CLEAR_CART" });
      alert(
        `Đơn hàng ${data.orderId || ""} đã được đặt thành công! Chúng tôi sẽ liên hệ với bạn sớm.`
      );
      router.push("/orders");
    } catch (error) {
      console.warn("Order failed, fallback local", error);
      const order: Order = {
        id: `ORD-${Date.now()}`,
        items: state.items,
        total: state.total,
        customerInfo: formData,
        date: new Date().toISOString(),
        status: "pending",
      };
      dispatch({ type: "PLACE_ORDER", payload: order });
      dispatch({ type: "CLEAR_CART" });
      alert(`Đơn hàng ${order.id} đã được đặt thành công!`);
      router.push("/orders");
    }
  };

  if (redirecting) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12">Thanh Toán</h1>

        {user && (
          <div className="mb-6 rounded-lg bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-blue-700">
            Đã tự động điền thông tin từ tài khoản{" "}
            <span className="font-semibold">{user.email}</span>. Bạn có thể chỉnh sửa nếu cần.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* FORM */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Thông Tin Khách Hàng</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Họ và tên"
                className="w-full border p-2 rounded"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email"
                className="w-full border p-2 rounded"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Số điện thoại"
                className="w-full border p-2 rounded"
              />
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Địa chỉ"
                className="w-full border p-2 rounded"
              />
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              >
                <option value="credit_card">Thẻ tín dụng</option>
                <option value="bank_transfer">Chuyển khoản</option>
                <option value="cash">Tiền mặt</option>
              </select>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700"
              >
                Đặt Hàng
              </button>
            </form>
          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Đơn Hàng</h2>
            {state.items.map((item) => (
              <div key={item.id} className="flex justify-between mb-2">
                <div>
                  <p>{item.name}</p>
                  <p className="text-sm text-gray-500">SL: {item.quantity}</p>
                </div>
                <p className="font-bold">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
            <hr className="my-4" />
            <div className="flex justify-between font-bold text-lg">
              <span>Tổng:</span>
              <span className="text-blue-600">{formatPrice(state.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}