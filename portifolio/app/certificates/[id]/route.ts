import { getCertificateFile } from "@/src/lib/certificates";

/** Shows an uploaded certificate. The starter ones are plain files in public/certificates. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const file = /^[1-9]\d{0,8}$/.test(id) ? await getCertificateFile(Number(id)) : null;
  if (!file) return new Response("There is no certificate here.", { status: 404 });
  return new Response(file.body, {
    headers: {
      "Content-Type": file.type,
      "Content-Length": String(file.size),
      "Content-Disposition": "inline",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
