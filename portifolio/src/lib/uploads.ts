import "server-only";
import { db } from "./db";
import { fileType, MAX_FILE_BYTES, PART_BYTES, PICTURE_PATH } from "./files";

// Hosts refuse large requests, so the browser sends a file in pieces (see useSave.ts).
// They wait in upload_parts until the form is saved, then Postgres joins them.
// Project pictures stay there as pieces, for as long as a project uses them.

// Small enough that the first page of a PDF shows early on a slow line.
const READ_BYTES = 500_000;

export type Upload = { id: string; name: string; type: string };

const isId = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f-]{36}$/.test(value);

export async function savePart(upload: unknown, part: number, data: Uint8Array) {
  if (!isId(upload) || !Number.isInteger(part) || part < 0 || part >= Math.ceil(MAX_FILE_BYTES / PART_BYTES))
    throw new Error("Invalid piece");
  if (data.length === 0 || data.length > PART_BYTES) throw new Error("Invalid piece size");
  if (part === 0)
    await db().query(
      `delete from upload_parts where created_at < now() - interval '1 day'
       and not exists (select 1 from projects where image_url = '${PICTURE_PATH}' || upload)`,
    );
  await db().query(
    `insert into upload_parts (upload, part, data) values ($1, $2, $3)
     on conflict (upload, part) do update set data = excluded.data`,
    [upload, part, data],
  );
}

/** Reads what the form says about an uploaded file: null when there is none, or what is wrong with it. */
export async function findUpload(form: FormData, field: string): Promise<Upload | { error: string } | null> {
  const id = form.get(field);
  if (!id) return null;
  if (!isId(id)) return { error: "The file did not arrive. Choose it again." };
  const { rows } = await db().query<{ start: Uint8Array | null; size: number }>(
    `select (select substring(data from 1 for 12) from upload_parts where upload = $1 and part = 0) as start,
       coalesce(sum(length(data)), 0)::int as size
     from upload_parts where upload = $1`,
    [id],
  );
  const { start, size } = rows[0];
  if (!start || size !== Number(form.get(`${field}Size`))) return { error: "The file did not arrive whole. Try again." };
  return { id, name: String(form.get(`${field}Name`) ?? "").slice(0, 200), type: fileType(start) ?? "" };
}

/** SQL for the whole file. `param` is the placeholder that holds the upload's id. */
export const joinedParts = (param: string) =>
  `(select string_agg(data, ''::bytea order by part) from upload_parts where upload = ${param}::uuid)`;

export const forgetUpload = (id: string) => db().query("delete from upload_parts where upload = $1", [id]);

/** An uploaded project picture. Only finds files that a project uses, so other uploads stay private. */
export async function getPicture(id: string) {
  if (!isId(id)) return null;
  const { rows } = await db().query<{ start: Uint8Array; parts: number; size: number }>(
    `select (select substring(data from 1 for 12) from upload_parts where upload = $1::uuid and part = 0) as start,
       count(*)::int as parts, sum(length(data))::int as size
     from upload_parts
     where upload = $1::uuid and exists (select 1 from projects where image_url = $2)
     having count(*) > 0`,
    [id, PICTURE_PATH + id],
  );
  if (!rows[0]) return null;
  const { start, parts, size } = rows[0];
  let part = 0;
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { rows } = await db().query<{ piece: string }>(
        "select encode(data, 'base64') as piece from upload_parts where upload = $1 and part = $2",
        [id, part],
      );
      if (!rows[0]) return controller.error(new Error("The picture was removed while it was being sent"));
      controller.enqueue(new Uint8Array(Buffer.from(rows[0].piece, "base64")));
      if (++part === parts) controller.close();
    },
  });
  return { type: fileType(start) ?? "application/octet-stream", size, body };
}

/** Sends a stored file piece by piece. `column` and `from` are our own SQL, never input. */
export function streamFile(column: string, from: string, params: unknown[], size: number) {
  let offset = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      // As base64: the usual format for bytea is twice the size of the file, this adds a third.
      const { rows } = await db().query<{ piece: string | null }>(
        `select encode(substring(${column} from ${offset + 1} for ${READ_BYTES}), 'base64') as piece from ${from}`,
        params,
      );
      const piece = Buffer.from(rows[0]?.piece ?? "", "base64");
      if (!piece.length) return controller.error(new Error("The file changed while it was being sent"));
      controller.enqueue(new Uint8Array(piece));
      offset += piece.length;
      if (offset >= size) controller.close();
    },
  });
}
