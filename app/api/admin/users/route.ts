import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';

export async function GET() {
  try {
    const pool = await sql.connect(getDbConfig());
    const result = await pool.request().query(`SELECT Id, FullName, Email, Phone, Address, CreatedAt FROM dbo.Users ORDER BY CreatedAt DESC`);
    await pool.close();
    return NextResponse.json(result.recordset);
  } catch (err: any) {
    console.error('DB error', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, fullName, email, phone, address } = body;
    const pool = await sql.connect(getDbConfig());
    await pool.request()
      .input('Id', sql.BigInt, id)
      .input('FullName', sql.NVarChar(200), fullName)
      .input('Email', sql.NVarChar(200), email)
      .input('Phone', sql.NVarChar(50), phone)
      .input('Address', sql.NVarChar(500), address)
      .query(`INSERT INTO dbo.Users (Id, FullName, Email, Phone, Address) VALUES (@Id, @FullName, @Email, @Phone, @Address)`);
    await pool.close();
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('DB error', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
