import "server-only";
import { db } from "./db";

export const MAX_CV_BYTES = 4_000_000;

export type CvInfo = { name: string; size: number; updatedAt: Date };

/** The uploaded CV, or null while the site still uses db/default-cv.pdf. */
export async function getCvInfo(): Promise<CvInfo | null> {
  const { rows } = await db().query<CvInfo>(
    `select name, length(data)::int as size, updated_at as "updatedAt" from cv`,
  );
  return rows[0] ?? null;
}

export async function getCvData(): Promise<Uint8Array | null> {
  const { rows } = await db().query<{ data: Uint8Array }>("select data from cv");
  return rows[0]?.data ?? null;
}

export async function saveCv(name: string, data: Uint8Array) {
  await db().query(
    `insert into cv (id, name, data) values (1, $1, $2)
     on conflict (id) do update set name = excluded.name, data = excluded.data, updated_at = now()`,
    [name, data],
  );
}

export const isPdf = (data: Uint8Array) => Buffer.from(data.subarray(0, 5)).toString("latin1") === "%PDF-";
