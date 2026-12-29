import "server-only";
import { db } from "./db";
import { forgetUpload, joinedParts, streamFile, type Upload } from "./uploads";

export type CvInfo = { name: string; size: number; updatedAt: Date };

/** The uploaded CV, or null while the site still uses db/default-cv.pdf. */
export async function getCvInfo(): Promise<CvInfo | null> {
  const { rows } = await db().query<CvInfo>(
    `select name, length(data)::int as size, updated_at as "updatedAt" from cv`,
  );
  return rows[0] ?? null;
}

export async function getCvFile() {
  const info = await getCvInfo();
  return info && { size: info.size, body: streamFile("data", "cv", [], info.size) };
}

export async function saveCv(file: Upload) {
  await db().query(
    `insert into cv (id, name, data) values (1, $1, ${joinedParts("$2")})
     on conflict (id) do update set name = excluded.name, data = excluded.data, updated_at = now()`,
    [file.name, file.id],
  );
  await forgetUpload(file.id);
}
