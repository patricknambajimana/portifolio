import Link from "next/link";
import Imigongo from "@/src/components/Imigongo";

/** The card that the sign-up, sign-in and account pages share. */
export default function AccountPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden p-5">
      <Imigongo id="account-pattern" className="absolute inset-0 h-full opacity-35" />
      <div className="glass frosted relative w-full max-w-md p-7 sm:p-10">
        <h1 className="display text-3xl">{title}</h1>
        {children}
        <Link href="/" prefetch={false} className="text-link mt-6 inline-block font-semibold">
          Back to the site
        </Link>
      </div>
    </main>
  );
}
