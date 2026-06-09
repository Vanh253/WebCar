"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  fullName: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* =========================
   CHUẨN HÓA USER DATA
   (xử lý cả PascalCase từ SQL Server lẫn camelCase)
========================= */
const normalizeUser = (data: any): User => ({
  id: String(data?.id ?? data?.Id ?? ""),
  email: data?.email ?? data?.Email ?? "",
  fullName: data?.fullName ?? data?.FullName ?? "",
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("webcar_user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const normalized = normalizeUser(parsed);

        // Nếu user cũ trong localStorage không có email (do bug cũ),
        // xóa đi để bắt buộc login lại
        if (!normalized.email) {
          localStorage.removeItem("webcar_user");
        } else {
          setUser(normalized);
          // Ghi lại localStorage với shape đúng
          localStorage.setItem("webcar_user", JSON.stringify(normalized));
        }
      } catch {
        localStorage.removeItem("webcar_user");
      }
    }
    localStorage.removeItem("webcar_users");
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const raw = await response.json();
        const userData = normalizeUser(raw);

        if (!userData.email) {
          console.error("Login response thiếu email:", raw);
          return false;
        }

        setUser(userData);
        localStorage.setItem("webcar_user", JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error("API login failed", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (
    email: string,
    password: string,
    fullName: string
  ): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      if (response.ok) {
        const raw = await response.json();
        const userData = normalizeUser(raw);

        setUser(userData);
        localStorage.setItem("webcar_user", JSON.stringify(userData));
        return { success: true };
      }
      if (response.status === 409) {
        return { success: false, message: "Email đã được đăng ký" };
      }
      const errorBody = await response.json().catch(() => null);
      const message =
        errorBody?.error || "Lỗi khi đăng ký, vui lòng thử lại sau";
      return { success: false, message };
    } catch (error) {
      console.error("API signup failed", error);
      return { success: false, message: "Không thể kết nối tới máy chủ" };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("webcar_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}