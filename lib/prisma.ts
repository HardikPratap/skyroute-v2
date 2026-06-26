// NOTE: PrismaClient runs on the Node.js runtime only. Every route / Server
// Component that imports this needs `export const runtime = "nodejs"`.
//
// Auto-selects the driver:
//  - Neon (…neon.tech): the serverless adapter (WebSocket sessions), so an
//    idle-suspended Neon doesn't leave a stale connection to error on reuse.
//  - anything else (self-hosted Postgres on the VPS, local Postgres): the
//    standard Prisma client over a normal TCP pool — no autosuspend, no adapter.
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

const url = process.env.DATABASE_URL ?? "";
const useNeon = url.includes("neon.tech");

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function createPrisma(): PrismaClient {
  const log: ("error" | "warn")[] =
    process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"];

  if (useNeon) {
    neonConfig.webSocketConstructor = ws;
    return new PrismaClient({
      adapter: new PrismaNeon({ connectionString: url }),
      log,
    });
  }
  return new PrismaClient({ log });
}

export const prisma = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
