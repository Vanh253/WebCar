"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/components/AdminContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { isAdmin, adminLogin } = useAdmin();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      router.push("/admin/dashboard");
    }
  }, [isAdmin, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!password) {
      setError("Nhập mật khẩu admin để tiếp tục.");
      setIsLoading(false);
      return;
    }

    if (adminLogin(password)) {
      router.push("/admin/dashboard");
    } else {
      setError("Mật khẩu admin không đúng.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">⚙️</div>
          <h1 className="text-4xl font-bold text-white mb-2">WebCar Admin</h1>
          <p className="text-purple-200">Hệ thống quản lý xe hơi</p>
        </div>
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-purple-100 mb-3">
                Mật khẩu quản trị viên
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent text-white placeholder-purple-200/50 transition"
                placeholder="••••••••"
                autoFocus
              />
            </div>
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm flex items-center">
                <span className="mr-2">⚠️</span>
                {error}
              </div>
            )}
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4 text-sm text-blue-100">
              <p className="font-semibold mb-2">🔐 Mật khẩu demo:</p>
              <code className="bg-black/30 px-3 py-1 rounded text-blue-300">admin123</code>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 duration-200"
            >
              {isLoading ? "Đang xác minh..." : "Đăng Nhập"}
            </button>
          </form>
        </div>
        <p className="text-center text-purple-200/60 text-sm mt-6">© 2026 WebCar - Quản lý hệ thống</p>
      </div>
    </div>
  );
}
