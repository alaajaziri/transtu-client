import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const config = {
  root,
  port: Number(process.env.PORT) || 3000,
  jwtSecret: process.env.JWT_SECRET || 'dev-jwt-secret-change-me',
  jwtExpires: process.env.JWT_EXPIRES || '7d',
  qrSecret: process.env.QR_SECRET || 'dev-qr-secret-change-me',
  tz: process.env.APP_TZ || 'Africa/Tunis',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  dbType: process.env.DB_TYPE || 'json',
  seedDemo: process.env.SEED_DEMO === 'true' || (process.env.SEED_DEMO !== 'false' && (process.env.DB_TYPE || 'json') === 'json'),
  dbFile: path.resolve(root, process.env.DB_FILE || './data/db.json'),
  dbHost: process.env.DB_HOST,
  dbPort: Number(process.env.DB_PORT) || 5432,
  dbName: process.env.DB_NAME,
  dbUser: process.env.DB_USER,
  dbPassword: process.env.DB_PASSWORD,
};
