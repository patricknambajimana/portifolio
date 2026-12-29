import Link from "next/link";
import { redirect } from "next/navigation";
import Imigongo from "@/src/components/Imigongo";
import { adminConfigured, isAdmin } from "@/src/lib/auth";
import { profile } from "@/src/lib/profile";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden p-5">
      <Imigongo id="login-pattern" className="absolute inset-0 h-full opacity-35" />
      <div className="glass frosted relative w-full max-w-md p-7 sm:p-10">
        <h1 className="display text-3xl">Dashboard</h1>
        <p className="mt-2 text-muted">Sign in to manage {profile.name}&apos;s portfolio.</p>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-6 leading-relaxed">
            Sign-in is not set up on this server. Set DATABASE_URL, ADMIN_PASSWORD (at least 12 characters) and
            SESSION_SECRET (at least 32 characters), then restart it.
          </p>
        )}
        <Link href="/" prefetch={false} className="text-link mt-6 inline-block font-semibold">
          Back to the site
        </Link>
      </div>
    </main>
  );
}
