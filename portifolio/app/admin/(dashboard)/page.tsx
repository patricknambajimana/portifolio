import Link from "next/link";
import { FolderPlus, PenLine } from "lucide-react";
import { requireAdmin } from "@/src/lib/auth";
import { getCvInfo, MAX_CV_BYTES } from "@/src/lib/cv";
import { countUnread, listMessages } from "@/src/lib/messages";
import { listPosts } from "@/src/lib/posts";
import { listProjects } from "@/src/lib/projects";
import { dailyVisits } from "@/src/lib/visits";
import CvForm from "./CvForm";
import { shortDate } from "./format";

export default async function OverviewPage() {
  await requireAdmin();
  const [messages, unread, posts, projects, days, cv] = await Promise.all([
    listMessages(4),
    countUnread(),
    listPosts(4),
    listProjects(),
    dailyVisits(),
    getCvInfo(),
  ]);
  const today = days[days.length - 1].visitors;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="display text-4xl">Overview</h1>
          <p className="mt-2 text-muted">
            {today} {today === 1 ? "visitor" : "visitors"} today.{" "}
            <Link href="/admin/visitors" className="text-link font-semibold">
              See visitors
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/posts" className="button button-solid">
            <PenLine size={18} aria-hidden="true" />
            Write a post
          </Link>
          <Link href="/admin/projects" className="button">
            <FolderPlus size={18} aria-hidden="true" />
            Add a project
          </Link>
        </div>
      </div>

      <div className="mt-8 grid items-start gap-6 xl:grid-cols-2">
        <Panel
          title="Messages"
          note={unread > 0 ? `${unread} unread` : "All read"}
          href="/admin/messages"
          empty="No messages yet. They arrive here when someone uses your contact form."
          items={messages.map((message) => ({
            id: message.id,
            title: message.name,
            text: message.body,
            date: message.createdAt,
            strong: !message.readAt,
          }))}
        />
        <Panel
          title="Latest posts"
          href="/admin/posts"
          empty="No posts yet. Share something you built, or ask for help with DevOps."
          items={posts.map((post) => ({ id: post.id, title: post.title, text: post.body, date: post.createdAt }))}
        />
      </div>

      <section className="glass mt-6 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display text-xl">Your CV</h2>
          <a href="/cv?view" target="_blank" className="text-link font-semibold">
            View<span className="sr-only"> your CV</span>
          </a>
        </div>
        <p className="mt-3 break-words">
          {cv ? cv.name : "The CV that came with the site"}
          {cv && (
            <span className="block text-sm text-muted">
              {Math.max(1, Math.round(cv.size / 1000)).toLocaleString("en")} KB, uploaded {shortDate(cv.updatedAt)}
            </span>
          )}
        </p>
        <CvForm maxBytes={MAX_CV_BYTES} />
      </section>

      <section className="glass mt-6 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display text-xl">Projects on your site</h2>
          <Link href="/admin/projects" className="text-link font-semibold">
            Edit projects
          </Link>
        </div>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="border-t border-line py-3">
              <p className="font-semibold">{project.name}</p>
              <p className="text-sm text-muted">{project.tagline}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

type PanelProps = {
  title: string;
  note?: string;
  href: string;
  empty: string;
  items: { id: number; title: string; text: string; date: Date; strong?: boolean }[];
};

function Panel({ title, note, href, empty, items }: PanelProps) {
  return (
    <section className="glass min-w-0 p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="display text-xl">
          {title}
          {note && items.length > 0 && <span className="ml-3 text-sm font-semibold text-sun">{note}</span>}
        </h2>
        <Link href={href} className="text-link font-semibold">
          See all<span className="sr-only"> {title.toLowerCase()}</span>
        </Link>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-muted">{empty}</p>
      ) : (
        <ul className="mt-4">
          {items.map((item) => (
            <li key={item.id} className="border-t border-line py-3">
              <div className="flex justify-between gap-4">
                <p className={`truncate ${item.strong ? "font-bold text-sun" : "font-semibold"}`}>{item.title}</p>
                <time dateTime={item.date.toISOString()} className="shrink-0 text-sm text-muted">
                  {shortDate(item.date)}
                </time>
              </div>
              <p className="truncate text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
