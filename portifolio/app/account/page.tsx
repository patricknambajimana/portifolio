import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUser } from "@/src/lib/accounts";
import AccountPanel from "./AccountPanel";
import { signOut } from "./actions";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  return (
    <AccountPanel title="Your account">
      <dl className="mt-6 space-y-4">
        <div>
          <dt className="text-muted">Name</dt>
          <dd className="break-words font-semibold">{user.name}</dd>
        </div>
        <div>
          <dt className="text-muted">Email</dt>
          <dd className="break-all font-semibold">{user.email}</dd>
        </div>
      </dl>
      <form action={signOut} className="mt-8">
        <button type="submit" className="button w-full">
          Sign out
        </button>
      </form>
    </AccountPanel>
  );
}
