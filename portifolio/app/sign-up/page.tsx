import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/src/lib/accounts";
import AccountForm from "../account/AccountForm";
import AccountPanel from "../account/AccountPanel";

export const metadata: Metadata = { title: "Create an account" };
export const dynamic = "force-dynamic";

export default async function SignUpPage() {
  if (await currentUser()) redirect("/account");
  return (
    <AccountPanel title="Create an account">
      <AccountForm mode="sign-up" />
      <p className="mt-2 text-muted">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-link font-semibold">
          Sign in
        </Link>
      </p>
    </AccountPanel>
  );
}
