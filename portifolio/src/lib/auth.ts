import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasDatabase } from "./db";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7;

export const adminConfigured = () =>
  (process.env.ADMIN_PASSWORD ?? "").length >= 12 &&
  (process.env.SESSION_SECRET ?? "").length >= 32 &&
  hasDatabase();

const digest = (value: string) => createHash("sha256").update(value).digest();

// The password is part of the key, so changing it signs every session out.
const sign = (expires: string) =>
  createHmac("sha256", `${process.env.SESSION_SECRET}:${process.env.ADMIN_PASSWORD}`)
    .update(expires)
    .digest("hex");

const equal = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export const passwordMatches = (password: string) =>
  adminConfigured() && equal(password, process.env.ADMIN_PASSWORD!);

export async function startSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Boolean(expires && signature) && equal(signature, sign(expires)) && Number(expires) > Date.now();
}

/** Call at the top of every admin page and every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
