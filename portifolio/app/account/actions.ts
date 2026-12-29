"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { accounts, accountsConfigured } from "@/src/lib/accounts";
import { withinLimit } from "@/src/lib/rate-limit";
import { parseSignUp } from "@/src/lib/validation";

export type AccountState = { error?: string; name?: string; email?: string };

const UNREACHABLE = "Accounts are not reachable right now. Try again in a moment.";

export async function signUp(_: AccountState, form: FormData): Promise<AccountState> {
  const parsed = parseSignUp(form);
  const typed = { name: String(form.get("name") ?? ""), email: String(form.get("email") ?? "") };
  if (!parsed.ok) return { ...typed, error: parsed.errors };
  if (!accountsConfigured()) return { ...typed, error: UNREACHABLE };
  try {
    if (!(await withinLimit("sign-up", await headers(), 5, 60)))
      return { ...typed, error: "Too many new accounts from here. Try again in an hour." };
    const { error } = await accounts().signUp.email(parsed.value);
    if (error) {
      console.error("Sign-up was refused", error.status, error.message);
      return { ...typed, error: (error.status ?? 500) < 500 ? error.message || UNREACHABLE : UNREACHABLE };
    }
  } catch (error) {
    console.error("Sign-up failed", error);
    return { ...typed, error: UNREACHABLE };
  }
  redirect("/account");
}

export async function signIn(_: AccountState, form: FormData): Promise<AccountState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { email, error: "Enter your email and password." };
  if (!accountsConfigured()) return { email, error: UNREACHABLE };
  try {
    if (!(await withinLimit("account-login", await headers(), 10, 15)))
      return { email, error: "Too many attempts. Try again in 15 minutes." };
    const { error } = await accounts().signIn.email({ email, password });
    if (error) return { email, error: error.status === 401 ? "That email or password is not right." : UNREACHABLE };
  } catch (error) {
    console.error("Sign-in failed", error);
    return { email, error: UNREACHABLE };
  }
  redirect("/account");
}

export async function signOut() {
  await accounts().signOut();
  redirect("/sign-in");
}
