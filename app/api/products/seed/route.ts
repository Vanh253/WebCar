import { NextResponse } from 'next/server';
import sql from 'mssql';
import { getDbConfig } from '@/lib/db';
import { cars as defaultCars } from '@/app/data/cars';

const mapInsertedProduct = (row: any) => ({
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
  image: row.Image,
});

export async function GET() {
  try {
    const pool = await sql.connect(getDbConfig());
    const inserted: any[] = [];

    for (const car of defaultCars) {
      const exists = await pool.request()
        .input('Name', sql.NVarChar(200), car.name)
        .input('Year', sql.Int, car.year)
        .query('SELECT Id FROM dbo.Products WHERE Name = @Name AND Year = @Year');

      if (exists.recordset.length > 0) {
        continue;
      }

      const result = await pool.request()
        .input('Name', sql.NVarChar(200), car.name)
        .input('Brand', sql.NVarChar(100), car.brand)
        .input('Year', sql.Int, car.year)
        .input('Price', sql.BigInt, car.price)
        .input('Color', sql.NVarChar(50), car.color)
        .input('Transmission', sql.NVarChar(50), car.transmission)
        .input('Fuel', sql.NVarChar(50), car.fuel)
        .input('Mileage', sql.Int, car.mileage)
        .input('Description', sql.NVarChar(1000), car.description)
        .input('Features', sql.NVarChar(sql.MAX), JSON.stringify(car.features || []))
        .input('Image', sql.NVarChar(1000), car.image)
        .query(`INSERT INTO dbo.Products (Name, Brand, Year, Price, Color, Transmission, Fuel, Mileage, Description, Features, Image)
                OUTPUT INSERTED.*
                VALUES (@Name, @Brand, @Year, @Price, @Color, @Transmission, @Fuel, @Mileage, @Description, @Features, @Image)`);

      inserted.push(mapInsertedProduct(result.recordset[0]));
    }

    await pool.close();
    return NextResponse.json({ inserted: inserted.length, products: inserted });
  } catch (err: any) {
    console.error('DB error /api/products/seed GET', err.message || err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
