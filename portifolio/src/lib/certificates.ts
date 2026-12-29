import "server-only";
import starterCertificates from "@/db/certificates.json";
import { db, hasDatabase } from "./db";
import { forgetUpload, joinedParts, streamFile, type Upload } from "./uploads";
import type { CertificateInput } from "./validation";

export type Certificate = CertificateInput & { id: number; fileSize: number | null };

export async function listCertificates(): Promise<Certificate[]> {
  const { rows } = await db().query<Certificate>(
    `select id, title, issuer, year, month, url, length(file)::int as "fileSize"
     from certificates order by year desc, month desc nulls last, id desc`,
  );
  return rows;
}

/** For the public page: falls back to the starter certificates so the site always renders. */
export async function getPublicCertificates(): Promise<Certificate[]> {
  if (hasDatabase()) {
    try {
      return await listCertificates();
    } catch (error) {
      console.error("Could not load certificates, showing the starter list", error);
    }
  }
  return starterCertificates.map((c, i) => ({ ...c, id: i + 1, fileSize: null }));
}

// The size changes when the file is replaced, so browsers can safely keep the old address in their cache.
export const certificateLink = ({ id, url, fileSize }: Certificate) =>
  fileSize ? `/certificates/${id}?v=${fileSize}` : url;

export async function getCertificateFile(id: number) {
  const { rows } = await db().query<{ size: number; type: string }>(
    "select length(file)::int as size, file_type as type from certificates where id = $1 and file is not null",
    [id],
  );
  if (!rows[0]) return null;
  return { ...rows[0], body: streamFile("file", "certificates where id = $1", [id], rows[0].size) };
}

const values = (c: CertificateInput) => [c.title, c.issuer, c.year, c.month, c.url];

export async function createCertificate(c: CertificateInput, file: Upload | null) {
  await db().query(
    `insert into certificates (title, issuer, year, month, url, file, file_type)
     values ($1, $2, $3, $4, $5, ${joinedParts("$6")}, $7)`,
    [...values(c), file?.id ?? null, file?.type ?? null],
  );
  if (file) await forgetUpload(file.id);
}

/** `file` replaces the stored one, null removes it, and undefined leaves it as it is. */
export async function updateCertificate(id: number, c: CertificateInput, file?: Upload | null) {
  const { rowCount } = await db().query(
    `update certificates set title = $1, issuer = $2, year = $3, month = $4, url = $5,
       file = case when $7::boolean then ${joinedParts("$8")} else file end,
       file_type = case when $7::boolean then $9::text else file_type end
     where id = $6`,
    [...values(c), id, file !== undefined, file?.id ?? null, file?.type ?? null],
  );
  if (file) await forgetUpload(file.id);
  return rowCount === 1;
}

export async function deleteCertificate(id: number) {
  await db().query("delete from certificates where id = $1", [id]);
}
