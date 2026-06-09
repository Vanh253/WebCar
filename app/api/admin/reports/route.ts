import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';

type OrdersByStatus = Record<string, number>;

type RevenueByDayRow = {
  day: string;
  revenue: number;
};

function mapRevenueByDay(rows: RevenueByDayRow[]) {
  // day will be ISO date string (YYYY-MM-DD)
  return {
    days: rows.map((r) => r.day),
    revenues: rows.map((r) => Number(r.revenue) || 0),
  };
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const range = url.searchParams.get('range') || '30';

    // range: 7 | 30 | all
    const pool = await sql.connect(getDbConfig());

    const parsedRange = range === '7' ? 7 : range === '30' ? 30 : null;

    // Totals
    const totalsResult = await pool
      .request()
      .query(`
        SELECT 
          (SELECT COUNT(*) FROM dbo.Orders) AS TotalOrders,
          (SELECT COUNT(*) FROM dbo.Users) AS TotalUsers,
          (SELECT COALESCE(SUM(Total), 0) FROM dbo.Orders) AS TotalRevenue
      `);

    const totals = totalsResult.recordset?.[0] || {
      TotalOrders: 0,
      TotalUsers: 0,
      TotalRevenue: 0,
    };

    // Orders by status
    const statusResult = await pool
      .request()
      .query(`
        SELECT Status, COUNT(*) AS Count
        FROM dbo.Orders
        GROUP BY Status
      `);

    const ordersByStatus: OrdersByStatus = (statusResult.recordset || []).reduce(
      (acc: OrdersByStatus, row: any) => {
        acc[String(row.Status)] = Number(row.Count) || 0;
        return acc;
      },
      {}
    );

    // Revenue by day
    // Use SQL Server DATEADD + CAST to group by day.
    const revenueByDayRows: RevenueByDayRow[] = parsedRange
      ? (
          await pool
            .request()
            .query(`
              SELECT 
                CONVERT(VARCHAR(10), o.CreatedAt, 23) AS day, -- YYYY-MM-DD
                COALESCE(SUM(o.Total), 0) AS revenue
              FROM dbo.Orders o
              WHERE o.CreatedAt >= DATEADD(DAY, -${parsedRange}, GETDATE())
              GROUP BY CONVERT(VARCHAR(10), o.CreatedAt, 23)
              ORDER BY day ASC
            `)
        ).recordset
      : (
          await pool
            .request()
            .query(`
              SELECT 
                CONVERT(VARCHAR(10), o.CreatedAt, 23) AS day, -- YYYY-MM-DD
                COALESCE(SUM(o.Total), 0) AS revenue
              FROM dbo.Orders o
              GROUP BY CONVERT(VARCHAR(10), o.CreatedAt, 23)
              ORDER BY day ASC
            `)
        ).recordset;

    // Top products (by quantity sold)
    const topProductsResult = await pool
      .request()
      .query(`
        SELECT TOP 8
          p.Id AS productId,
          p.Name AS name,
          p.Brand AS brand,
          SUM(oi.Quantity) AS quantity,
          COALESCE(SUM(oi.Quantity * oi.UnitPrice), 0) AS revenue
        FROM dbo.OrderItems oi
        JOIN dbo.Products p ON p.Id = oi.ProductId
        JOIN dbo.Orders o ON o.Id = oi.OrderId
        ${parsedRange ? `WHERE o.CreatedAt >= DATEADD(DAY, -${parsedRange}, GETDATE())` : ''}
        GROUP BY p.Id, p.Name, p.Brand
        ORDER BY quantity DESC
      `);

    await pool.close();

    const revenueByDay = mapRevenueByDay(revenueByDayRows as any);

    const topProducts = (topProductsResult.recordset || []).map((r: any) => ({
      productId: Number(r.productId),
      name: String(r.name),
      brand: String(r.brand),
      quantity: Number(r.quantity) || 0,
      revenue: Number(r.revenue) || 0,
    }));

    return NextResponse.json({
      totals: {
        totalRevenue: Number(totals.TotalRevenue) || 0,
        totalOrders: Number(totals.TotalOrders) || 0,
        totalUsers: Number(totals.TotalUsers) || 0,
      },
      ordersByStatus,
      revenueByDay,
      topProducts,
      range,
    });
  } catch (err: any) {
    console.error('DB error /api/admin/reports GET', err?.message || err);
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}

