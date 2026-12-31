import { getPicture } from "@/src/lib/uploads";

/** Shows a project picture uploaded from the dashboard. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const picture = await getPicture((await params).id);
  if (!picture) return new Response("There is no picture here.", { status: 404 });
  return new Response(picture.body, {
    headers: {
      "Content-Type": picture.type,
      "Content-Length": String(picture.size),
      // A new picture gets a new address, so this one never changes.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
