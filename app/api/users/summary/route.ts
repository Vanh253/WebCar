import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const email = url.searchParams.get('email');
    if (!email) {
      return NextResponse.json({ error: 'Email là bắt buộc' }, { status: 400 });
    }

    const pool = await sql.connect(getDbConfig());
    const userResult = await pool.request()
      .input('Email', sql.NVarChar(200), email)
      .query('SELECT Id, FullName, Email, Phone, Address, CreatedAt FROM dbo.Users WHERE Email = @Email');

    if (!userResult.recordset || userResult.recordset.length === 0) {
      await pool.close();
      return NextResponse.json({ error: 'Người dùng không tồn tại' }, { status: 404 });
    }

    const user = userResult.recordset[0];
    const summaryResult = await pool.request()
      .input('UserId', sql.BigInt, user.Id)
      .query('SELECT COUNT(*) AS OrderCount, COALESCE(SUM(Total), 0) AS TotalSpent FROM dbo.Orders WHERE UserId = @UserId');

    await pool.close();

    return NextResponse.json({
      user,
      summary: summaryResult.recordset[0],
    });
  } catch (err: any) {
    console.error('DB error /api/users/summary GET', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
