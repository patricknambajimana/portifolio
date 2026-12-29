import type { Post } from "@/src/lib/posts";
import ExternalLink from "./ExternalLink";
import RespondLink from "./RespondLink";

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Africa/Kigali" });
const kinds = { build: "Built", request: "Request" };

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="mt-8 space-y-5">
      {posts.map((post) => (
        <li key={post.id} className="glass grid gap-3 p-6 sm:p-8 lg:grid-cols-[13rem_1fr] lg:gap-10">
          <div>
            <p className={`font-semibold ${post.kind === "request" ? "text-sun" : ""}`}>
              {kinds[post.kind]}
              {post.topic && `: ${post.topic}`}
            </p>
            <time dateTime={post.createdAt.toISOString()} className="text-muted">
              {date.format(post.createdAt)}
            </time>
          </div>
          <div className="min-w-0">
            <h3 className="display break-words text-2xl">{post.title}</h3>
            <p className="mt-3 max-w-[65ch] whitespace-pre-wrap break-words text-muted">{post.body}</p>
            {(post.url || post.kind === "request") && (
              <div className="mt-4 flex flex-wrap gap-6">
                {post.kind === "request" && <RespondLink title={post.title} />}
                {post.url && <ExternalLink href={post.url} text="Open link" about={post.title} />}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
