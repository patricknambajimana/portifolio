import "server-only";
import { createRealtime, rawSql } from "@neon/realtime/server";
import { LIVE_MESSAGES_SQL, type Message } from "./messages";

let realtime: ReturnType<typeof createRealtime> | undefined;

// Created on first use, because `next build` imports this file without the secrets.
const getRealtime = () =>
  (realtime ??= createRealtime({
    secret: process.env.NEON_REALTIME_SECRET!,
    db: new URL(process.env.DATABASE_URL!).pathname.slice(1),
    debugMode: process.env.NODE_ENV === "development",
  }));

/** The address browsers connect to, or undefined when live updates are not set up. */
export const realtimeUrl = () =>
  process.env.DATABASE_URL && process.env.NEON_REALTIME_SECRET ? process.env.NEON_REALTIME_URL : undefined;

/** Whoever holds the result can read every message until it expires. Check for the admin first. */
export const sealMessages = () => getRealtime().seal({ query: rawSql<Message>(LIVE_MESSAGES_SQL) });
