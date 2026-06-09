"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAdmin } from "@/app/components/AdminContext";

type OrdersByStatus = Record<string, number>;

type ReportsResponse = {
  totals: {
    totalRevenue: number;
    totalOrders: number;
    totalUsers: number;
  };
  ordersByStatus: OrdersByStatus;
  revenueByDay: {
    days: string[];
    revenues: number[];
  };
  topProducts: Array<{
    productId: number;
    name: string;
    brand: string;
    quantity: number;
    revenue: number;
  }>;
  range: string;
};

function formatVND(value: number) {
  if (!Number.isFinite(value)) return "0";
  return (value / 1_000_000_000).toFixed(2);
}

/* =========================
   LINE CHART (IMPROVED UI)
========================= */
function SimpleLineChart({
  days,
  revenues,
}: {
  days: string[];
  revenues: number[];
}) {
  const w = 900;
  const h = 280;

  const padLeft = 50;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 40;

  const safe = revenues.map((v) => Number(v) || 0);
  const max = Math.max(...safe, 0);

  const plotW = w - padLeft - padRight;
  const plotH = h - padTop - padBottom;

  const getX = (i: number) =>
    days.length <= 1 ? padLeft : padLeft + (i / (days.length - 1)) * plotW;

  const getY = (v: number) =>
    padTop + (1 - (v / (max || 1))) * plotH;

  const points = safe.map((v, i) => `${getX(i)},${getY(v)}`).join(" ");

  const labelCount = Math.min(5, days.length);
  const labels = Array.from({ length: labelCount }, (_, i) =>
    Math.round((i * (days.length - 1)) / Math.max(1, labelCount - 1))
  );

  return (
    <div className="bg-white rounded-2xl shadow-md border p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">
          📈 Doanh thu theo ngày
        </h3>
        <span className="text-xs text-gray-500">Đơn vị: tỷ VNĐ</span>
      </div>

      <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
        {/* grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padTop + (1 - t) * plotH;
          return (
            <g key={t}>
              <line
                x1={padLeft}
                x2={w - padRight}
                y1={y}
                y2={y}
                stroke="#eee"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                fontSize="11"
                fill="#888"
                textAnchor="end"
              >
                {(t * max / 1_000_000_000).toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* line */}
        {safe.length > 0 && (
          <polyline
            points={points}
            fill="none"
            stroke="#4f46e5"
            strokeWidth="3"
          />
        )}

        {/* points */}
        {safe.map((v, i) => (
          <circle
            key={i}
            cx={getX(i)}
            cy={getY(v)}
            r={4}
            fill="#fff"
            stroke="#4f46e5"
            strokeWidth={2}
          />
        ))}

        {/* x axis */}
        {labels.map((i) => (
          <text
            key={i}
            x={getX(i)}
            y={h - 15}
            fontSize="11"
            textAnchor="middle"
            fill="#777"
          >
            {days[i]?.slice(5, 10)}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* =========================
   PAGE
========================= */
export default function AdminReportsPage() {
  const router = useRouter();
  const { isAdmin } = useAdmin();

  const [range, setRange] = useState<"7" | "30" | "all">("30");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<ReportsResponse | null>(null);

  useEffect(() => {
    if (!isAdmin) router.push("/admin/login");
  }, [isAdmin, router]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `/api/admin/reports?range=${range === "all" ? "all" : range}`
        );
        if (!res.ok) throw new Error(await res.text());

        const json = (await res.json()) as ReportsResponse;
        setData(json);
      } catch (e: any) {
        setError(e.message || "Lỗi tải dữ liệu");
      } finally {
        setLoading(false);
      }
    };

    if (isAdmin) fetchData();
  }, [range, isAdmin]);

  const statusRows = useMemo(() => {
    const map = data?.ordersByStatus || {};
    return [
      { key: "pending", label: "Chờ xác nhận", color: "yellow" },
      { key: "confirmed", label: "Đã xác nhận", color: "blue" },
      { key: "shipped", label: "Đang giao", color: "purple" },
      { key: "delivered", label: "Đã giao", color: "green" },
    ].map((s) => ({
      ...s,
      count: map[s.key] || 0,
    }));
  }, [data]);

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            📊 Dashboard báo cáo
          </h1>
          <p className="text-gray-500 text-sm">
            Thống kê doanh thu & đơn hàng hệ thống
          </p>
        </div>

        <div className="flex gap-2">
          {["7", "30", "all"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r as any)}
              className={`px-4 py-2 rounded-lg text-sm border transition ${
                range === r
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {r === "all" ? "Tất cả" : `${r} ngày`}
            </button>
          ))}

          <Link
            href="/admin/orders"
            className="px-4 py-2 text-sm rounded-lg bg-gray-900 text-white hover:bg-black"
          >
            Đơn hàng
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 border">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-gray-500 mb-4">Đang tải dữ liệu...</div>
      )}

      {data && (
        <>
          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-5 rounded-2xl shadow border">
              <p className="text-gray-500 text-sm">Doanh thu</p>
              <p className="text-2xl font-bold text-green-600">
                {formatVND(data.totals.totalRevenue)} Tỷ
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow border">
              <p className="text-gray-500 text-sm">Đơn hàng</p>
              <p className="text-2xl font-bold text-blue-600">
                {data.totals.totalOrders}
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow border">
              <p className="text-gray-500 text-sm">Khách hàng</p>
              <p className="text-2xl font-bold text-purple-600">
                {data.totals.totalUsers}
              </p>
            </div>
          </div>

          {/* CHART + STATUS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-2xl shadow border p-5">
              <h3 className="font-bold mb-3">Trạng thái đơn hàng</h3>

              <div className="space-y-2">
                {statusRows.map((s) => (
                  <div
                    key={s.key}
                    className="flex justify-between p-2 border rounded-lg"
                  >
                    <span>{s.label}</span>
                    <b>{s.count}</b>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <SimpleLineChart
                days={data.revenueByDay.days}
                revenues={data.revenueByDay.revenues}
              />
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow border p-5">
            <h3 className="font-bold mb-4">🔥 Top sản phẩm</h3>

            <table className="w-full text-sm">
              <thead className="text-left text-gray-500 border-b">
                <tr>
                  <th className="py-2">Tên</th>
                  <th>Hãng</th>
                  <th>Số lượng</th>
                  <th>Doanh thu</th>
                </tr>
              </thead>

              <tbody>
                {data.topProducts.map((p) => (
                  <tr key={p.productId} className="border-b hover:bg-gray-50">
                    <td className="py-2 font-medium">{p.name}</td>
                    <td>{p.brand}</td>
                    <td className="text-indigo-600 font-bold">
                      {p.quantity}
                    </td>
                    <td className="text-green-600 font-bold">
                      {formatVND(p.revenue)} Tỷ
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}