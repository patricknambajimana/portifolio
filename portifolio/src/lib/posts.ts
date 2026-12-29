import "server-only";
import { db, hasDatabase } from "./db";
import type { PostInput } from "./validation";

export type Post = PostInput & { id: number; createdAt: Date };

export async function listPosts(limit = 200): Promise<Post[]> {
  const { rows } = await db().query<Post>(
    `select id, kind, title, topic, body, url, created_at as "createdAt"
     from posts order by created_at desc, id desc limit $1`,
    [limit],
  );
  return rows;
}

/** For the public page: a database problem hides the posts instead of breaking the site. */
export async function getPublicPosts(): Promise<Post[]> {
  if (!hasDatabase()) return [];
  try {
    return await listPosts(20);
  } catch (error) {
    console.error("Could not load posts", error);
    return [];
  }
}

const values = (p: PostInput) => [p.kind, p.title, p.topic, p.body, p.url];

export async function createPost(p: PostInput) {
  await db().query("insert into posts (kind, title, topic, body, url) values ($1, $2, $3, $4, $5)", values(p));
}

export async function updatePost(id: number, p: PostInput) {
  const { rowCount } = await db().query(
    "update posts set kind = $1, title = $2, topic = $3, body = $4, url = $5 where id = $6",
    [...values(p), id],
  );
  return rowCount === 1;
}

export async function deletePost(id: number) {
  await db().query("delete from posts where id = $1", [id]);
}
