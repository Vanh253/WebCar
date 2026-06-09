import { NextResponse } from "next/server";
import sql from "mssql";
import { getDbConfig } from "@/lib/db";

/* =========================
   GET ORDERS
========================= */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const email = url.searchParams.get("email");

  try {
    const pool = await sql.connect(getDbConfig());
    const request = pool.request();

    if (email) {
      request.input("Email", sql.NVarChar(200), email);
    }

    const query = `
      SELECT 
        o.Id AS OrderId,
        o.Total,
        o.Status,
        o.PaymentMethod,
        o.ShippingAddress,
        o.Phone,
        o.CreatedAt,

        u.FullName AS CustomerName,
        u.Email AS CustomerEmail,

        oi.Id AS OrderItemId,
        oi.ProductId,
        oi.Quantity,
        oi.UnitPrice,

        p.Name AS ProductName,
        p.Brand,
        p.Year,
        p.Color,
        p.Transmission,
        p.Fuel,
        p.Mileage,
        p.Description,
        p.Features,
        p.ImgUrl AS Image

      FROM dbo.Orders o
      JOIN dbo.Users u ON u.Id = o.UserId
      JOIN dbo.OrderItems oi ON oi.OrderId = o.Id
      JOIN dbo.Products p ON p.Id = oi.ProductId
      ${email ? "WHERE u.Email = @Email" : ""}
      ORDER BY o.CreatedAt DESC
    `;

    const result = await request.query(query);
    await pool.close();

    const rows = result.recordset;

    /* =========================
       GROUP ORDERS
    ========================= */
    const ordersMap = new Map<number, any>();

    rows.forEach((row) => {
      if (!ordersMap.has(row.OrderId)) {
        ordersMap.set(row.OrderId, {
          orderRow: row,
          items: [],
        });
      }

      const order = ordersMap.get(row.OrderId);

      order.items.push({
        id: row.OrderItemId,
        productId: row.ProductId,
        quantity: row.Quantity,
        price: row.UnitPrice,
        name: row.ProductName,
        brand: row.Brand,
        year: row.Year,
        color: row.Color,
        transmission: row.Transmission,
        fuel: row.Fuel,
        mileage: row.Mileage,
        description: row.Description,
        features: row.Features ? JSON.parse(row.Features) : [],
        image: row.Image,
      });
    });

    const orders = Array.from(ordersMap.values()).map((o) => ({
      id: o.orderRow.OrderId,
      total: o.orderRow.Total,
      status: o.orderRow.Status,
      paymentMethod: o.orderRow.PaymentMethod,

      createdAt: o.orderRow.CreatedAt,

      customerInfo: {
        name: o.orderRow.CustomerName || "",
        email: o.orderRow.CustomerEmail || "",
        phone: o.orderRow.Phone || "",
        address: o.orderRow.ShippingAddress || "",
      },

      items: o.items || [],
    }));

    return NextResponse.json(orders);
  } catch (err: any) {
    console.error("DB error /api/orders GET", err.message || err);
    return NextResponse.json(
      { error: err.message || String(err) },
      { status: 500 }
    );
  }
}

/* =========================
   CREATE ORDER
========================= */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, total, customerInfo, paymentMethod } = body;

    if (!items?.length || !customerInfo?.email?.trim()) {
      return NextResponse.json(
        { error: "Dữ liệu đơn hàng không hợp lệ" },
        { status: 400 }
      );
    }

    const pool = await sql.connect(getDbConfig());

    /* =========================
       CHECK USER
    ========================= */
    const userResult = await pool
      .request()
      .input("Email", sql.NVarChar(200), customerInfo.email)
      .query("SELECT Id FROM dbo.Users WHERE Email = @Email");

    let userId: number;

    if (userResult.recordset.length > 0) {
      userId = userResult.recordset[0].Id;
    } else {
      const insertUser = await pool
        .request()
        .input("FullName", sql.NVarChar(200), customerInfo.name)
        .input("Email", sql.NVarChar(200), customerInfo.email)
        .input("PasswordHash", sql.NVarChar(500), "")
        .input("Phone", sql.NVarChar(50), customerInfo.phone || null)
        .input("Address", sql.NVarChar(500), customerInfo.address || null)
        .query(`
          INSERT INTO dbo.Users (FullName, Email, PasswordHash, Phone, Address)
          OUTPUT INSERTED.Id
          VALUES (@FullName, @Email, @PasswordHash, @Phone, @Address)
        `);

      userId = insertUser.recordset[0].Id;
    }

    /* =========================
       CREATE ORDER
    ========================= */
    const orderResult = await pool
      .request()
      .input("UserId", sql.BigInt, userId)
      .input("Total", sql.Decimal(18, 2), total)
      .input("Status", sql.NVarChar(50), "pending")
      .input("PaymentMethod", sql.NVarChar(100), paymentMethod || null)
      .input("ShippingAddress", sql.NVarChar(500), customerInfo.address || null)
      .input("Phone", sql.NVarChar(50), customerInfo.phone || null)
      .query(`
        INSERT INTO dbo.Orders 
          (UserId, Total, Status, PaymentMethod, ShippingAddress, Phone, CreatedAt)
        OUTPUT INSERTED.Id
        VALUES 
          (@UserId, @Total, @Status, @PaymentMethod, @ShippingAddress, @Phone, GETDATE())
      `);

    const orderId = orderResult.recordset[0].Id;

    /* =========================
       INSERT ITEMS
    ========================= */
    for (const item of items) {
      await pool
        .request()
        .input("OrderId", sql.BigInt, orderId)
        .input("ProductId", sql.Int, item.id)
        .input("Quantity", sql.Int, item.quantity)
        .input("UnitPrice", sql.Decimal(18, 2), item.price)
        .query(`
          INSERT INTO dbo.OrderItems (OrderId, ProductId, Quantity, UnitPrice)
          VALUES (@OrderId, @ProductId, @Quantity, @UnitPrice)
        `);
    }

    await pool.close();

    return NextResponse.json({
      ok: true,
      orderId,
    });
  } catch (err: any) {
    console.error("DB error /api/orders POST", err.message || err);
    return NextResponse.json(
      { error: err.message || String(err) },
      { status: 500 }
    );
  }
}