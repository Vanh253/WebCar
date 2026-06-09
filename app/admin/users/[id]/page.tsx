"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAdmin } from "@/app/components/AdminContext";

export default function AdminUserDetail() {
  const router = useRouter();
  const params = useParams();
  const { isAdmin } = useAdmin();
  const [user, setUser] = useState<any | null>(null);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!isAdmin) {
      router.push("/admin/login");
      return;
    }

    const id = params?.id;
    if (!id) {
      router.push("/admin/users");
      return;
    }

    (async () => {
      try {
        const res = await fetch(`/api/admin/users/${id}`);
        if (res.ok) {
          const data = await res.json();
          setUser(data);
          return;
        }
        const message = await res.text();
        setApiError(`API lỗi: ${res.status} ${res.statusText} ${message}`);
      } catch (e: any) {
        setApiError(`Không thể kết nối API: ${e?.message || e}`);
      }
    })();
  }, [isAdmin, router, params]);

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <Link href="/admin/users" className="text-sm text-blue-600 hover:underline">
          ← Quay về danh sách
        </Link>
      </div>

      {apiError ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {apiError}
          <div className="mt-2 text-sm text-red-600">Đang dùng dữ liệu cục bộ nếu có.</div>
        </div>
      ) : null}

      <h2 className="text-2xl font-bold mb-4">Chi tiết người dùng</h2>

      {!user ? (
        <div className="p-6 bg-white rounded shadow">Người dùng không tìm thấy.</div>
      ) : (
        <div className="bg-white rounded-lg shadow p-6">
          <p className="mb-2">
            <strong>ID:</strong> {user.id}
          </p>
          <p className="mb-2">
            <strong>Họ Tên:</strong> {user.fullName}
          </p>
          <p className="mb-2">
            <strong>Email:</strong> {user.email}
          </p>
          {user.phone && (
            <p className="mb-2">
              <strong>Số điện thoại:</strong> {user.phone}
            </p>
          )}
          {user.address && (
            <p className="mb-2">
              <strong>Địa chỉ:</strong> {user.address}
            </p>
          )}

          <p className="text-gray-500 text-sm mt-4">
            Ngày tạo: {new Date(parseInt(user.id, 10)).toLocaleString("vi-VN")}
          </p>
        </div>
      )}
    </div>
  );
}
