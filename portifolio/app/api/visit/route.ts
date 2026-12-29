import { hasDatabase } from "@/src/lib/db";
import { withinLimit } from "@/src/lib/rate-limit";
import { forgetVisitor, isBot, parseVisit, recordVisit, rememberVisitor } from "@/src/lib/visits";

const done = () => new Response(null, { status: 204 });

export async function POST(request: Request) {
  const { headers } = request;
  const site = headers.get("sec-fetch-site");
  if (!hasDatabase() || isBot(headers.get("user-agent") ?? "") || (site && site !== "same-origin")) return done();

  let input: { event?: unknown } | null = null;
  try {
    const raw = await request.text();
    if (raw.length <= 4000) input = JSON.parse(raw);
  } catch {
    // Handled below, like any other request that makes no sense.
  }
  const visit = parseVisit(input, headers.get("host"));
  const choice = input?.event;
  if (!visit && choice !== "accept" && choice !== "decline") return new Response(null, { status: 400 });

  try {
    if (!(await withinLimit("visit", headers, 200, 60))) return done();
    if (visit) await recordVisit(visit, headers);
    else if (choice === "accept") await rememberVisitor(headers);
    else await forgetVisitor(headers);
  } catch (error) {
    // Counting must never get in a visitor's way.
    console.error("Could not record a visit", error);
  }
  return done();
}
