import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { status } = body;
    if (!status) {
      return NextResponse.json({ error: 'Trạng thái không hợp lệ' }, { status: 400 });
    }

    const pool = await sql.connect(getDbConfig());
    await pool.request()
      .input('Id', sql.BigInt, params.id)
      .input('Status', sql.NVarChar(50), status)
      .query('UPDATE dbo.Orders SET Status = @Status WHERE Id = @Id');
    await pool.close();

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('DB error /api/orders/[id] PUT', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const pool = await sql.connect(getDbConfig());
    await pool.request()
      .input('Id', sql.BigInt, params.id)
      .query('DELETE FROM dbo.OrderItems WHERE OrderId = @Id; DELETE FROM dbo.Orders WHERE Id = @Id;');
    await pool.close();
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('DB error /api/orders/[id] DELETE', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
