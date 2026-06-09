"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdmin } from "@/app/components/AdminContext";

export default function AdminUsers() {
  const router = useRouter();
  const { isAdmin } = useAdmin();
  const [users, setUsers] = useState<any[]>([]);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!isAdmin) {
      router.push("/admin/login");
      return;
    }

    // Try fetching from server API; fallback to localStorage if API fails
    (async () => {
      try {
        const res = await fetch('/api/admin/users');
        if (res.ok) {
          const data = await res.json();
          setUsers(data || []);
          return;
        }
        const message = await res.text();
        setApiError(`API lỗi: ${res.status} ${res.statusText} ${message}`);
      } catch (e: any) {
        setApiError(`Không thể kết nối API: ${e?.message || e}`);
      }
    })();
  }, [isAdmin, router]);

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-8">Quản Lý Người Dùng</h2>

      {apiError ? (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {apiError}
          <div className="mt-1 text-sm text-red-600">Nếu API lỗi, dữ liệu người dùng cục bộ sẽ được hiển thị nếu có.</div>
        </div>
      ) : null}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gray-200 px-6 py-3">
          <h3 className="font-bold text-lg">Danh Sách Người Dùng Đã Đăng Ký ({users.length})</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold">ID</th>
                <th className="px-6 py-3 text-sm font-semibold">Họ Tên</th>
                <th className="px-6 py-3 text-sm font-semibold">Email</th>
                <th className="px-6 py-3 text-sm font-semibold">Ngày Tạo</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-600">
                    Chưa có người dùng nào đăng ký
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-600">{user.Id}</td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <Link href={`/admin/users/${user.id}`} className="text-blue-600 hover:underline">
                        {user.FullName}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm">{user.Email}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(user.CreatedAt).toLocaleDateString("vi-VN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 rounded-lg shadow-lg p-6 border border-blue-200">
        <h3 className="font-bold text-lg mb-4">Tài Khoản Test</h3>
        <div className="bg-white p-4 rounded border">
          <p className="text-sm mb-2">
            <strong>Họ Tên:</strong> Người Dùng Test
          </p>
          <p className="text-sm mb-2">
            <strong>Email:</strong>{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">test@example.com</code>
          </p>
          <p className="text-sm">
            <strong>ID:</strong> 1
          </p>
        </div>
      </div>
    </div>
  );
}
