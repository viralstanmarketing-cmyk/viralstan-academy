import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { env } from "../config/env";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  pgPool?: Pool;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(env.databaseUrl && env.databaseUrl.length > 0);
}

function createPrismaClient(): PrismaClient | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  const pool =
    globalForPrisma.pgPool ??
    new Pool({
      connectionString: env.databaseUrl,
    });

  if (!env.isProd) {
    globalForPrisma.pgPool = pool;
  }

  const adapter = new PrismaPg(pool);
  return new PrismaClient({
    adapter,
    log: env.isProd ? ["error"] : ["error", "warn"],
  });
}

export const prisma: PrismaClient | null =
  globalForPrisma.prisma ?? createPrismaClient();

if (!env.isProd && prisma) {
  globalForPrisma.prisma = prisma;
}
