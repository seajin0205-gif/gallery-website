import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { databaseUrlIsConfigured } from "@/lib/database-url";
import { PrismaClient } from "@/lib/generated/prisma/client";

export { databaseUrlIsConfigured };

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/** One connection per serverless instance. Supabase needs TLS from Vercel. */
function createPool(connectionString: string) {
  let connection = connectionString;
  let ssl: { rejectUnauthorized: false } | undefined;
  try {
    const url = new URL(connectionString);
    const host = url.hostname;
    if (host.endsWith(".supabase.co") || host.endsWith(".supabase.com")) {
      ssl = { rejectUnauthorized: false };
      url.searchParams.delete("sslmode");
      connection = url.toString();
    }
  } catch {
    connection = connectionString;
  }
  return new Pool({ connectionString: connection, max: 1, ssl });
}

export function getPrisma() {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;

  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg(createPool(connectionString)),
  });
  globalForPrisma.prisma = prisma;
  return prisma;
}
