import { NextResponse } from "next/server";
import sql from "mssql";
import { getDbConfig } from "@/lib/db";

export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const pool = await sql.connect(getDbConfig());

    await pool.request()
      .input("Email", sql.NVarChar(200), body.email)
      .input("FullName", sql.NVarChar(200), body.fullName)
      .input("Phone", sql.NVarChar(50), body.phone)
      .input("Address", sql.NVarChar(500), body.address)
      .query(`
        UPDATE dbo.Users
        SET
          FullName = @FullName,
          Phone = @Phone,
          Address = @Address
        WHERE Email = @Email
      `);

    return NextResponse.json({
      success: true,
    });

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}