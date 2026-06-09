"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Car, cars as defaultCars } from "@/app/data/cars";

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

interface AdminContextType {
  isAdmin: boolean;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;
  cars: Car[];
  addCar: (car: Omit<Car, "id">) => void;
  updateCar: (id: number, car: Partial<Car>) => void;
  deleteCar: (id: number) => void;
  orders: Order[];
  updateOrderStatus: (orderId: string, status: string) => Promise<void>;
  refreshOrders: () => Promise<void>;
  getStats: () => { totalSales: number; totalOrders: number; totalCars: number };
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_PASSWORD = "admin123"; // Mật khẩu admin test

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [cars, setCars] = useState<Car[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  /* =========================
     LOAD CARS + ADMIN SESSION (localStorage)
  ========================= */
  useEffect(() => {
    const loadLocal = () => {
      const savedCars = localStorage.getItem("webcar_cars");
      const adminSession = localStorage.getItem("webcar_admin");

      setCars(savedCars ? JSON.parse(savedCars) : defaultCars);
      if (adminSession) setIsAdmin(true);
    };

    loadLocal();

    // Sync khi tab khác đổi localStorage
    const handleStorageChange = () => loadLocal();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  /* =========================
     FETCH ORDERS TỪ API
  ========================= */
  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error("Fetch orders failed");
      const data = await res.json();

      const mapped: Order[] = data.map((o: any) => ({
        id: String(o.id),
        items: o.items || [],
        total: o.total,
        customerInfo: {
          name: o.customerInfo?.name || "",
          email: o.customerInfo?.email || "",
          phone: o.customerInfo?.phone || "",
          address: o.customerInfo?.address || "",
          paymentMethod: o.paymentMethod || "",
        },
        date: o.createdAt,
        status: o.status,
      }));

      setOrders(mapped);
    } catch (err) {
      console.error("Lỗi load orders:", err);
    }
  };

  // Load orders mỗi khi admin login
  useEffect(() => {
    if (!isAdmin) return;
    fetchOrders();
  }, [isAdmin]);

  /* =========================
     SAVE CARS VÀO localStorage
  ========================= */
  useEffect(() => {
    if (cars.length > 0) {
      localStorage.setItem("webcar_cars", JSON.stringify(cars));
    }
  }, [cars]);

  /* =========================
     ADMIN LOGIN / LOGOUT
  ========================= */
  const adminLogin = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      localStorage.setItem("webcar_admin", "true");
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdmin(false);
    setOrders([]);
    localStorage.removeItem("webcar_admin");
  };

  /* =========================
     CRUD CARS (vẫn dùng localStorage)
  ========================= */
  const addCar = (car: Omit<Car, "id">) => {
    const newId = Math.max(0, ...cars.map((c) => c.id)) + 1;
    const newCar: Car = { ...car, id: newId };
    setCars([...cars, newCar]);
  };

  const updateCar = (id: number, updates: Partial<Car>) => {
    setCars(cars.map((car) => (car.id === id ? { ...car, ...updates } : car)));
  };

  const deleteCar = (id: number) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  /* =========================
     UPDATE ORDER STATUS (gọi API)
  ========================= */
  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: status as any } : order
        )
      );
    } catch (err) {
      console.error("Lỗi update status:", err);
      alert("Cập nhật trạng thái thất bại");
    }
  };

  /* =========================
     REFRESH ORDERS (gọi tay từ component nếu cần)
  ========================= */
  const refreshOrders = async () => {
    await fetchOrders();
  };

  /* =========================
     STATS
  ========================= */
  const getStats = () => {
    const totalOrders = orders.length;
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalCars = cars.length;
    return { totalSales, totalOrders, totalCars };
  };

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        adminLogin,
        adminLogout,
        cars,
        addCar,
        updateCar,
        deleteCar,
        orders,
        updateOrderStatus,
        refreshOrders,
        getStats,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}