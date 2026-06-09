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
    const { email, password } = body;
    if (!email || !password) {
      return NextResponse.json({ error: 'Email và mật khẩu là bắt buộc' }, { status: 400 });
    }

    const passwordHash = hashPassword(password);
    const pool = await getConnectionPool();
    try {
      const result = await pool.request()
        .input('Email', sql.NVarChar(200), email)
        .input('PasswordHash', sql.NVarChar(500), passwordHash)
        .query('SELECT Id, FullName, Email FROM dbo.Users WHERE Email = @Email AND PasswordHash = @PasswordHash');

      if (!result.recordset || result.recordset.length === 0) {
        return NextResponse.json({ error: 'Email hoặc mật khẩu không chính xác' }, { status: 401 });
      }

      return NextResponse.json(result.recordset[0]);
    } finally {
      await pool.close();
    }

    // Trường hợp không có kết quả (thực tế đã return ở trên)
    return NextResponse.json({ error: 'Email hoặc mật khẩu không chính xác' }, { status: 401 });
  } catch (err: any) {
    console.error('DB error /api/auth/login', err.message || err);
    const message = err.message?.includes('connect')
      ? 'Không thể kết nối tới SQL Server'
      : err.message || 'Lỗi server khi đăng nhập';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
