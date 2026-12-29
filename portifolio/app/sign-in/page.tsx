import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/src/lib/accounts";
import AccountForm from "../account/AccountForm";
import AccountPanel from "../account/AccountPanel";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function SignInPage() {
  if (await currentUser()) redirect("/account");
  return (
    <AccountPanel title="Sign in">
      <AccountForm mode="sign-in" />
      <p className="mt-2 text-muted">
        New here?{" "}
        <Link href="/sign-up" className="text-link font-semibold">
          Create an account
        </Link>
      </p>
    </AccountPanel>
  );
}
