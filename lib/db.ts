import sql from 'mssql';

const normalizeEnvValue = (value?: string) => {
  if (!value) return value;
  return value.trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
};

const rawHost = normalizeEnvValue(process.env.DB_HOST) || 'localhost';
let server = rawHost;
let instanceName: string | undefined;
let port: number | undefined;

if (rawHost.includes('\\')) {
  const [hostPart, instancePart] = rawHost.split('\\');
  server = hostPart;
  instanceName = instancePart;
}

if (rawHost.includes(':')) {
  const [hostPart, portPart] = rawHost.split(':');
  if (!rawHost.includes('\\')) {
    server = hostPart;
    const portNumber = Number(portPart);
    if (!Number.isNaN(portNumber)) {
      port = portNumber;
    }
  }
}

const dbUser = normalizeEnvValue(process.env.DB_USER);
const dbPassword = normalizeEnvValue(process.env.DB_PASSWORD);

const config: sql.config = {
  server,
  database: normalizeEnvValue(process.env.DB_NAME) || 'WebCar',
  options: {
    encrypt: false,
    trustServerCertificate: true,
    instanceName,
  },
};

if (port) {
  config.port = port;
}

if (dbUser && dbPassword) {
  Object.assign(config, {
    user: dbUser,
    password: dbPassword,
  });
}

export function getDbConfig(): sql.config {
  return config;
}

export async function getConnectionPool(): Promise<sql.ConnectionPool> {
  console.log('DB connect config', {
    server: config.server,
    port: config.port,
    database: config.database,
    user: config.user,
    instanceName: config.options.instanceName,
  });

  const pool = await new sql.ConnectionPool(config).connect();
  return pool;
}
