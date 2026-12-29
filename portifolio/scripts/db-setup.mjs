// Prepares the database in DATABASE_URL. Safe to run more than once.
import { readFile } from "node:fs/promises";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import pg from "pg";
import { setupDatabase } from "../db/setup.mjs";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. You only need this script for a hosted database.");
  process.exit(1);
}

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
// Node gives each address 250 ms to answer. A database on another continent needs longer.
setDefaultAutoSelectFamilyAttemptTimeout(3000);
// Neon's own strings say "require". This keeps the same checks and avoids a warning from pg.
const connectionString = process.env.DATABASE_URL.replace("sslmode=require", "sslmode=verify-full");
const client = new pg.Client({ connectionString });
await client.connect();
try {
  const added = await setupDatabase(
    { exec: (sql) => client.query(sql), query: (sql, params) => client.query(sql, params) },
    await read("../db/schema.sql"),
    JSON.parse(await read("../db/projects.json")),
    JSON.parse(await read("../db/certificates.json")),
  );
  console.log(`Database is ready. Added ${added} projects.`);
} finally {
  await client.end();
}
