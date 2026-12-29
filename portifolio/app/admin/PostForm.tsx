"use client";

import type { Post } from "@/src/lib/posts";
import { savePost } from "./actions";
import { Field, SaveButton, submitWith } from "./fields";
import { useSave } from "./useSave";

export default function PostForm({ post }: { post?: Post }) {
  const [action, pending] = useSave(savePost, post ? "Post saved." : "Post published.");
  const prefix = post ? `post-${post.id}` : "post-new";
  const kinds = [
    ["build", "Something I built"],
    ["request", "A request"],
  ] as const;

  return (
    <form onSubmit={submitWith(action)} className="space-y-5">
      {post && <input type="hidden" name="id" value={post.id} />}
      <fieldset>
        <legend className="mb-1 text-sm font-semibold">Kind of post</legend>
        <div className="flex flex-wrap gap-x-6">
          {kinds.map(([kind, label]) => (
            <label key={kind} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                name="kind"
                value={kind}
                defaultChecked={(post?.kind ?? "build") === kind}
                className="size-5 accent-sun"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
        <Field prefix={prefix} name="title" label="Title" defaultValue={post?.title} required maxLength={120} />
        <Field prefix={prefix} name="topic" label="Topic" defaultValue={post?.topic} maxLength={40} placeholder="DevOps" />
      </div>
      <Field prefix={prefix} name="body" label="Text" rows={5} defaultValue={post?.body} required maxLength={2000} />
      <Field prefix={prefix} name="url" label="Link (optional)" type="url" defaultValue={post?.url ?? ""} />
      <SaveButton pending={pending} label={post ? "Save changes" : "Publish post"} />
    </form>
  );
}
