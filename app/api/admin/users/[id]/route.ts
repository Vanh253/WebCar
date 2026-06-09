import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id;
    const pool = await sql.connect(getDbConfig());
    const result = await pool.request()
      .input('Id', sql.BigInt, id)
      .query('SELECT Id, FullName, Email, Phone, Address, CreatedAt FROM dbo.Users WHERE Id = @Id');
    await pool.close();
    if (!result.recordset || result.recordset.length === 0) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json(result.recordset[0]);
  } catch (err: any) {
    console.error('DB error', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
