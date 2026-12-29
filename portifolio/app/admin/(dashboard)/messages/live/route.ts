import { isAdmin } from "@/src/lib/auth";
import { realtimeUrl, sealMessages } from "@/src/lib/live-messages";

const headers = { "Cache-Control": "private, no-store" };

// The open messages page calls this about once a minute to keep its live query running.
// It sits under /admin because the session cookie is only sent there.
export async function POST() {
  if (!(await isAdmin())) return Response.json({ error: "Sign in first." }, { status: 401, headers });
  if (!realtimeUrl()) return Response.json({ error: "Live updates are not set up." }, { status: 503, headers });
  return Response.json(await sealMessages(), { headers });
}
