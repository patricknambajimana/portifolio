import "server-only";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { Pool } from "pg";

// Node gives each address 250 ms to answer. A database on another continent needs longer.
setDefaultAutoSelectFamilyAttemptTimeout(3000);

export type Database = {
  query<T = unknown>(sql: string, params?: unknown[]): Promise<{ rows: T[]; rowCount: number | null }>;
};

const cache = globalThis as unknown as { pool?: Pool; local?: Promise<Database> };

// Without DATABASE_URL, development uses a database inside the app, stored in .data.
const useLocal = process.env.NODE_ENV === "development" && !process.env.DATABASE_URL;

export const hasDatabase = () => Boolean(process.env.DATABASE_URL) || useLocal;

async function openLocal(): Promise<Database> {
  const [{ PGlite }, { mkdir, readFile }, { setupDatabase }, projects] = await Promise.all([
    import("@electric-sql/pglite"),
    import("node:fs/promises"),
    import("@/db/setup.mjs"),
    import("@/db/projects.json"),
  ]);
  await mkdir(".data", { recursive: true });
  const local = await PGlite.create(".data/db");
  await setupDatabase(local, await readFile("db/schema.sql", "utf8"), projects.default);
  return {
    async query<T>(sql: string, params?: unknown[]) {
      const result = await local.query<T>(sql, params);
      return { rows: result.rows, rowCount: result.affectedRows ?? null };
    },
  };
}

function openPool() {
  const pool = new Pool({
    // Neon's own strings say "require". This keeps the same checks and avoids a warning from pg.
    connectionString: process.env.DATABASE_URL?.replace("sslmode=require", "sslmode=verify-full"),
    max: 3,
    connectionTimeoutMillis: 15000,
    idleTimeoutMillis: 10000,
  });
  // Without a listener, a dropped idle connection would crash the process.
  pool.on("error", (error) => console.error("Idle database connection failed", error));
  return pool;
}

export function db(): Database {
  if (process.env.NODE_ENV === "development" && useLocal) {
    return {
      async query<T>(sql: string, params?: unknown[]) {
        cache.local ??= openLocal();
        // Let the next request try again if opening it failed.
        cache.local.catch(() => (cache.local = undefined));
        return (await cache.local).query<T>(sql, params);
      },
    };
  }
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  return (cache.pool ??= openPool()) as unknown as Database;
}
