import mysql, { type Pool } from "mysql2/promise";
import { env } from "../config/env";

const globalForDb = globalThis as unknown as {
  mysqlPool?: Pool;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(env.databaseUrl && env.databaseUrl.length > 0);
}

function createSharedPool(): Pool | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  return mysql.createPool(env.databaseUrl);
}

export const pool: Pool | null =
  globalForDb.mysqlPool ?? createSharedPool();

if (!env.isProd && pool) {
  globalForDb.mysqlPool = pool;
}

export function getPool(): Pool {
  if (!pool) {
    throw new Error("MySQL connection pool is not initialized. Set DATABASE_URL.");
  }
  return pool;
}
