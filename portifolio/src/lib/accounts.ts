import "server-only";
import { createNeonAuth } from "@neon/auth/next/server";

// Visitor accounts, kept by Neon Auth. They have nothing to do with the dashboard:
// that has its own password and cookie in auth.ts, and an account never opens it.

export const accountsConfigured = () =>
  Boolean(process.env.NEON_AUTH_BASE_URL) && (process.env.NEON_AUTH_COOKIE_SECRET ?? "").length >= 32;

let auth: ReturnType<typeof createNeonAuth> | undefined;

/** Created on first use, because `next build` imports this file without the secrets. */
export const accounts = () =>
  (auth ??= createNeonAuth({
    baseUrl: process.env.NEON_AUTH_BASE_URL!,
    cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
  }));

/** The signed-in visitor, or null. */
export async function currentUser() {
  if (!accountsConfigured()) return null;
  const { data, error } = await accounts().getSession();
  if (error) console.error("Could not read the visitor's session", error.message);
  return data?.user ?? null;
}
