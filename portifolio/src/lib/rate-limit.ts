import "server-only";
import { createHmac } from "node:crypto";
import { db } from "./db";

/** The visitor's address as reported by the host, not by the visitor. */
export function clientIp(headers: Headers) {
  return (
    headers.get("x-nf-client-connection-ip") ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ??
    "unknown"
  );
}

/** Counts one attempt and says whether it is within the limit. */
export async function withinLimit(action: string, headers: Headers, limit: number, windowMinutes: number) {
  const secret = process.env.SESSION_SECRET || process.env.DATABASE_URL || "";
  const key = `${action}:${createHmac("sha256", secret).update(clientIp(headers)).digest("hex")}`;
  const { rows } = await db().query<{ hits: number }>(
    `insert into rate_limits as r (key, hits, resets_at)
     values ($1, 1, now() + make_interval(mins => $2))
     on conflict (key) do update set
       hits = case when r.resets_at <= now() then 1 else r.hits + 1 end,
       resets_at = case when r.resets_at <= now() then excluded.resets_at else r.resets_at end
     returning hits`,
    [key, windowMinutes],
  );
  return rows[0].hits <= limit;
}
