# Database: WebCar (SQL Server)

This folder contains a simple SQL Server schema for the WebCar project and instructions to run it.

Files:
- `schema.sql` — creates database `WebCar`, tables and inserts a test user.

Run with `sqlcmd` (Windows / SQL Server tools):

```powershell
sqlcmd -S <server> -U <username> -P <password> -i db\schema.sql
```

If you use Windows Authentication (integrated), run:

```powershell
sqlcmd -S <server> -E -i db\schema.sql
```

For the Next.js app, configure database environment variables in `.env.local` or your environment:

```env
DB_HOST=localhost        # or localhost\SQLEXPRESS
DB_NAME=WebCar
DB_USER=<sql_username>
DB_PASSWORD=<sql_password>
```

If `DB_HOST` is not set, the app will default to `localhost`.

A sample environment file is available at `.env.local.example`. Copy it to `.env.local` and update the values for your SQL Server instance.

Example `.env.local` values:
```env
DB_HOST="localhost\\SQLEXPRESS"
DB_NAME=WebCar
DB_USER=sa
DB_PASSWORD=YourPasswordHere
```

Common examples:
- Local default instance with integrated auth:
  `sqlcmd -S . -E -i db\schema.sql`
- Named instance `SQLEXPRESS`:
  `sqlcmd -S .\SQLEXPRESS -E -i db\schema.sql`

Node.js connection snippet (use `mssql` package):

```js
// install: npm i mssql
const sql = require('mssql');

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_HOST, // e.g. 'localhost\\SQLEXPRESS' or 'localhost'
  database: 'WebCar',
  options: { encrypt: false },
};

async function test() {
  const pool = await sql.connect(config);
  const result = await pool.request().query('SELECT TOP 10 * FROM dbo.Users');
  console.log(result.recordset);
  await pool.close();
}

test().catch(console.error);
```

Next steps I can do for you:
- Add a simple server-side API in this Next.js app to read/write the database.
- Generate seed data from `app/data/cars.ts` into `dbo.Cars`.
