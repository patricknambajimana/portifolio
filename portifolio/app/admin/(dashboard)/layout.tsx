import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { requireAdmin } from "@/src/lib/auth";
import { countUnread } from "@/src/lib/messages";
import { MarkOwner } from "@/src/components/VisitCounter";
import { profile } from "@/src/lib/profile";
import { signOut } from "../actions";
import DashboardNav from "./DashboardNav";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const unread = await countUnread();
  const action = "flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium text-muted hover:bg-white/10 hover:text-text";

  return (
    <div className="mx-auto grid max-w-[84rem] items-start gap-6 p-4 lg:grid-cols-[15rem_1fr] lg:gap-10 lg:p-6">
      <MarkOwner />
      <aside className="glass p-3 lg:sticky lg:top-6 lg:flex lg:min-h-[calc(100dvh-3rem)] lg:flex-col">
        <div className="flex items-center justify-between lg:block">
          <p className="display px-3 py-2 text-lg lg:py-4">{profile.name}</p>
          <div className="flex lg:hidden">
            <SiteLinks action={action} compact />
          </div>
        </div>
        <DashboardNav unread={unread} />
        <div className="mt-auto hidden border-t border-line pt-3 lg:block">
          <SiteLinks action={action} />
        </div>
      </aside>
      <main className="min-w-0 pb-16 lg:pt-4">{children}</main>
    </div>
  );
}

function SiteLinks({ action, compact = false }: { action: string; compact?: boolean }) {
  const label = compact ? "sr-only" : "";
  return (
    <>
      <Link href="/" prefetch={false} className={action}>
        <ExternalLink size={18} aria-hidden="true" />
        <span className={label}>View site</span>
      </Link>
      <form action={signOut}>
        <button type="submit" className={`${action} w-full cursor-pointer`}>
          <LogOut size={18} aria-hidden="true" />
          <span className={label}>Sign out</span>
        </button>
      </form>
    </>
  );
}
