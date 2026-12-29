"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, ChartColumn, FolderKanban, House, Inbox, PenLine } from "lucide-react";

const links = [
  { href: "/admin", label: "Overview", icon: House },
  { href: "/admin/posts", label: "Posts", icon: PenLine },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/certificates", label: "Certificates", icon: Award },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/visitors", label: "Visitors", icon: ChartColumn },
];

export default function DashboardNav({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Dashboard">
      <ul className="grid grid-cols-3 gap-1 sm:grid-cols-6 lg:grid-cols-1">
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-2 text-[0.6875rem] font-semibold text-muted hover:bg-white/10 hover:text-text aria-[current=page]:bg-sun aria-[current=page]:text-deep lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-base"
            >
              <Icon size={18} aria-hidden="true" />
              {label}
              {label === "Messages" && unread > 0 && (
                <span className="absolute right-2 top-1 min-w-5 rounded-full bg-sky px-1.5 text-center text-xs leading-5 text-deep lg:static lg:ml-auto">
                  {unread}
                  <span className="sr-only"> unread</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
