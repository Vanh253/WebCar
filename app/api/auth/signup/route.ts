import crypto from 'crypto';
import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getConnectionPool } from '@/lib/db';

const hashPassword = (password: string) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, password } = body;
    if (!fullName || !email || !password) {
      return NextResponse.json({ error: 'Vui lòng điền đủ thông tin đăng ký' }, { status: 400 });
    }

    const passwordHash = hashPassword(password);
    const pool = await getConnectionPool();
    try {
      const existing = await pool.request()
        .input('Email', sql.NVarChar(200), email)
        .query('SELECT Id FROM dbo.Users WHERE Email = @Email');

      if (existing.recordset.length > 0) {
        return NextResponse.json({ error: 'Email đã tồn tại' }, { status: 409 });
      }

      const id = Date.now();
      await pool.request()
        .input('Id', sql.BigInt, id)
        .input('FullName', sql.NVarChar(200), fullName)
        .input('Email', sql.NVarChar(200), email)
        .input('PasswordHash', sql.NVarChar(500), passwordHash)
        .query(`INSERT INTO dbo.Users (Id, FullName, Email, PasswordHash) VALUES (@Id, @FullName, @Email, @PasswordHash)`);

      return NextResponse.json({ id, fullName, email });
    } finally {
      await pool.close();
    }

    return NextResponse.json({ id, fullName, email });
  } catch (err: any) {
    console.error('DB error /api/auth/signup', err.message || err);
    const message = err.message?.includes('connect')
      ? 'Không thể kết nối tới SQL Server'
      : err.message || 'Lỗi server khi đăng ký tài khoản';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
