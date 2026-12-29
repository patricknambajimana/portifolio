import { hasDatabase } from "@/src/lib/db";
import { canEmail, emailMessage, saveMessage } from "@/src/lib/messages";
import { withinLimit } from "@/src/lib/rate-limit";
import { parseMessage } from "@/src/lib/validation";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  let input: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) return fail("That message is too long.", 413);
    input = JSON.parse(raw);
  } catch {
    return fail("The request was not valid JSON.", 400);
  }

  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (input && typeof input === "object" && "website" in input && input.website)
    return Response.json({ ok: true }, { status: 201 });

  const parsed = parseMessage(input);
  if (!parsed.ok) return Response.json({ errors: parsed.errors }, { status: 400 });

  let delivered = false;

  if (hasDatabase()) {
    try {
      if (!(await withinLimit("contact", request.headers, 5, 60)))
        return fail("You have sent several messages already. Try again in an hour, or email me.", 429);
      await saveMessage(parsed.value);
      delivered = true;
    } catch (error) {
      console.error("Could not save contact message", error);
    }
  }

  if (canEmail()) {
    try {
      await emailMessage(parsed.value);
      delivered = true;
    } catch (error) {
      console.error("Could not email contact message", error);
    }
  }

  if (!delivered) return fail("Your message was not sent. Please email me instead.", 503);
  return Response.json({ ok: true }, { status: 201 });
}
