// Prepares the database in DATABASE_URL. Safe to run more than once.
import { readFile } from "node:fs/promises";
import pg from "pg";
import { setupDatabase } from "../db/setup.mjs";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set. You only need this script for a hosted database.");
  process.exit(1);
}

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  const added = await setupDatabase(
    { exec: (sql) => client.query(sql), query: (sql, params) => client.query(sql, params) },
    await read("../db/schema.sql"),
    JSON.parse(await read("../db/projects.json")),
  );
  console.log(`Database is ready. Added ${added} projects.`);
} finally {
  await client.end();
}
