"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/components/AdminContext";
import Link from "next/link";

export default function AdminOrders() {
  const router = useRouter();
  const { isAdmin, orders, updateOrderStatus } = useAdmin();

  useEffect(() => {
    if (!isAdmin) router.push("/admin/login");
  }, [isAdmin, router]);

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
  };

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-8">Quản Lý Đơn Hàng</h2>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-6 py-3 text-left">ID Đơn Hàng</th>
              <th className="px-6 py-3 text-left">Khách Hàng</th>
              <th className="px-6 py-3 text-left">Số Lượng Xe</th>
              <th className="px-6 py-3 text-left">Tổng Tiền</th>
              <th className="px-6 py-3 text-left">Ngày Đặt</th>
              <th className="px-6 py-3 text-left">Trạng Thái</th>
              <th className="px-6 py-3 text-left">Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-600">
                  Chưa có đơn hàng nào
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id || order.Id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">
                    {order.id || order.Id}
                  </td>

                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="font-semibold">
                        {order.customerInfo?.name || "N/A"}
                      </p>
                      <p className="text-gray-600">
                        {order.customerInfo?.email || "N/A"}
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm">
                    {order.items?.length || 0}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold">
                    {(order.total || 0).toLocaleString("vi-VN")} đ
                  </td>

                  <td className="px-6 py-4 text-sm">
                    {order.date || order.CreatedAt
                      ? new Date(order.date || order.CreatedAt).toLocaleDateString("vi-VN")
                      : "-"}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status as keyof typeof statusColors]
                        }`}
                    >
                      {order.status === "pending" && "Chờ Xác Nhận"}
                      {order.status === "confirmed" && "Đã Xác Nhận"}
                      {order.status === "shipped" && "Đang Giao"}
                      {order.status === "delivered" && "Đã Giao"}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id || order.Id, e.target.value)
                      }
                      className="border rounded px-2 py-1 text-sm"
                    >
                      <option value="pending">Chờ Xác Nhận</option>
                      <option value="confirmed">Đã Xác Nhận</option>
                      <option value="shipped">Đang Giao</option>
                      <option value="delivered">Đã Giao</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {orders.length > 0 && (
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold mb-4">Chi Tiết Đơn Hàng</h3>
          <div className="space-y-6">
         {orders.map((order) => (
  <div key={order.id || order.Id} className="border rounded-lg p-4">
    <h4 className="font-bold text-lg mb-2">
      Đơn {order.id || order.Id}
    </h4>

    <p className="text-sm text-gray-600 mb-4">
      <strong>Địa chỉ:</strong>{" "}
      {order.customerInfo?.address || "Không có"}
    </p>

    <div className="bg-gray-50 p-3 rounded">
      <p className="text-sm font-semibold mb-2">Sản phẩm:</p>

      {(order.items || []).map((item, idx) => (
        <p key={idx} className="text-sm text-gray-700">
          • {item.name} x {item.quantity}
        </p>
      ))}
    </div>
  </div>
))}
          </div>
        </div>
      )}
    </div>
  );
}
