import "server-only";
import { db } from "./db";
import type { MessageInput } from "./validation";

export type Message = {
  id: number;
  name: string;
  email: string;
  body: string;
  readAt: Date | null;
  createdAt: Date;
};

export async function saveMessage({ name, email, message }: MessageInput) {
  await db().query("insert into messages (name, email, body) values ($1, $2, $3)", [name, email, message]);
}

const NEWEST = `select id, name, email, body, read_at as "readAt", created_at as "createdAt"
  from messages order by created_at desc, id desc`;

/** What the messages page subscribes to. A live query cannot use now() or other changing values. */
export const LIVE_MESSAGES_SQL = `${NEWEST} limit 200`;

export async function listMessages(limit = 200): Promise<Message[]> {
  const { rows } = await db().query<Message>(`${NEWEST} limit $1`, [limit]);
  return rows;
}

export async function countUnread(): Promise<number> {
  const { rows } = await db().query<{ count: number }>(
    "select count(*)::int as count from messages where read_at is null",
  );
  return rows[0].count;
}

export async function setMessageRead(id: number, read: boolean) {
  await db().query("update messages set read_at = case when $2 then now() end where id = $1", [id, read]);
}

export async function deleteMessage(id: number) {
  await db().query("delete from messages where id = $1", [id]);
}

export const canEmail = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);

export async function emailMessage({ name, email, message }: MessageInput) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO,
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n${name}\n${email}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}`);
}
