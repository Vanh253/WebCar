import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';

const mapProduct = (row: any) => ({
  id: row.Id,
  name: row.Name,
  brand: row.Brand,
  year: row.Year,
  price: row.Price,
  color: row.Color,
  transmission: row.Transmission,
  fuel: row.Fuel,
  mileage: row.Mileage,
  description: row.Description,
  features: row.Features ? JSON.parse(row.Features) : [],
  image: row.ImgUrl,
});

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const pool = await sql.connect(getDbConfig());
    const result = await pool.request()
      .input('Id', sql.Int, params.id)
      .query('SELECT * FROM dbo.Products WHERE Id = @Id');
    await pool.close();

    if (!result.recordset || result.recordset.length === 0) {
      return NextResponse.json({ error: 'Product không tồn tại' }, { status: 404 });
    }

    return NextResponse.json(mapProduct(result.recordset[0]));
  } catch (err: any) {
    console.error('DB error /api/products/[id] GET', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { name, brand, year, price, color, transmission, fuel, mileage, description, features, image } = body;

    const pool = await sql.connect(getDbConfig());
    await pool.request()
      .input('Id', sql.Int, params.id)
      .input('Name', sql.NVarChar(200), name)
      .input('Brand', sql.NVarChar(100), brand)
      .input('Year', sql.Int, year)
      .input('Price', sql.BigInt, price)
      .input('Color', sql.NVarChar(50), color)
      .input('Transmission', sql.NVarChar(50), transmission)
      .input('Fuel', sql.NVarChar(50), fuel)
      .input('Mileage', sql.Int, mileage)
      .input('Description', sql.NVarChar(1000), description)
      .input('Features', sql.NVarChar(sql.MAX), JSON.stringify(features || []))
      .input('ImgUrl', sql.NVarChar(1000), image)
      .query(`UPDATE dbo.Products
              SET Name = @Name, Brand = @Brand, Year = @Year, Price = @Price,
                  Color = @Color, Transmission = @Transmission, Fuel = @Fuel,
                  Mileage = @Mileage, Description = @Description, Features = @Features, ImgUrl = @ImgUrl
              WHERE Id = @Id`);

    await pool.close();
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('DB error /api/products/[id] PUT', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const pool = await sql.connect(getDbConfig());
    await pool.request()
      .input('Id', sql.Int, params.id)
      .query('DELETE FROM dbo.Products WHERE Id = @Id');
    await pool.close();
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('DB error /api/products/[id] DELETE', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
