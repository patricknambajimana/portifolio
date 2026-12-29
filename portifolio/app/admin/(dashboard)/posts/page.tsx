import { requireAdmin } from "@/src/lib/auth";
import { listPosts } from "@/src/lib/posts";
import { removePost } from "../../actions";
import PostForm from "../../PostForm";
import EditItem from "../EditItem";
import { shortDate } from "../format";

export default async function PostsPage() {
  await requireAdmin();
  const posts = await listPosts();

  return (
    <>
      <h1 className="display text-4xl">Posts</h1>
      <p className="mt-2 text-muted">Posts appear under Updates on your site. Visitors can respond to requests.</p>
      <div className="mt-8 grid items-start gap-6 xl:grid-cols-2">
        <section className="glass p-6">
          <h2 className="display mb-5 text-xl">Write a post</h2>
          <PostForm key={posts[0]?.id ?? 0} />
        </section>
        <section className="glass px-6 pb-2 pt-6">
          <h2 className="display text-xl">Published</h2>
          {posts.length === 0 ? (
            <p className="mb-4 mt-4 text-muted">Nothing published yet. Your first post will show here.</p>
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {posts.map((post) => (
                <EditItem
                  key={post.id}
                  id={post.id}
                  title={post.title}
                  note={`${post.kind === "request" ? "Request" : "Built"}${post.topic && `: ${post.topic}`}, ${shortDate(post.createdAt)}`}
                  remove={removePost}
                >
                  <PostForm post={post} />
                </EditItem>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
