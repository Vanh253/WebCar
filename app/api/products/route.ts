import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';
import { cars as defaultCars } from '@/app/data/cars';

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

export async function GET() {
  try {
    const pool = await sql.connect(getDbConfig());
    const result = await pool.request().query(`SELECT * FROM dbo.Products ORDER BY CreatedAt DESC`);
    await pool.close();
    return NextResponse.json(result.recordset.map(mapProduct));
  } catch (err: any) {
    console.error('DB error /api/products GET', err.message || err);
    return NextResponse.json(defaultCars);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, brand, year, price, color, transmission, fuel, mileage, description, features, image } = body;

    const pool = await sql.connect(getDbConfig());
    const result = await pool.request()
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
      .query(`INSERT INTO dbo.Products (Name, Brand, Year, Price, Color, Transmission, Fuel, Mileage, Description, Features, ImgUrl)
              OUTPUT INSERTED.*
              VALUES (@Name, @Brand, @Year, @Price, @Color, @Transmission, @Fuel, @Mileage, @Description, @Features, @ImgUrl)`);

    await pool.close();
    const inserted = result.recordset[0];
    return NextResponse.json(mapProduct(inserted));
  } catch (err: any) {
    console.error('DB error /api/products POST', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
