import "server-only";
import { createHmac } from "node:crypto";
import { db } from "./db";
import { clientIp } from "./rate-limit";

const ZONE = "Africa/Kigali";
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|facebookexternalhit|whatsapp\/|curl|wget|python|axios|node/i;

export const isBot = (agent: string) => !agent || BOTS.test(agent);

function deviceFrom(agent: string) {
  if (/ipad|tablet|android(?!.*mobile)/i.test(agent)) return "Tablet";
  if (/mobi|iphone|android/i.test(agent)) return "Phone";
  return "Computer";
}

/** Two-letter country code, as worked out by the host (Vercel or Netlify). Empty on a local server. */
function countryFrom(headers: Headers) {
  let code = headers.get("x-vercel-ip-country") ?? headers.get("x-country") ?? "";
  const netlify = headers.get("x-nf-geo");
  if (!code && netlify) {
    try {
      code = JSON.parse(Buffer.from(netlify, "base64").toString("utf8"))?.country?.code ?? "";
    } catch {
      // Not the format we know, so leave the country unknown.
    }
  }
  return /^[A-Z]{2}$/.test(code) ? code : "";
}

export type VisitInput = { event: "view" | "click"; label: string; source: string };

export function parseVisit(input: unknown, ownHost: string | null): VisitInput | null {
  if (!input || typeof input !== "object") return null;
  const { event, label, referrer, campaign } = input as Record<string, unknown>;
  if (event !== "view" && event !== "click") return null;
  let source = "";
  if (typeof campaign === "string" && campaign) source = campaign;
  else if (typeof referrer === "string" && referrer) {
    try {
      const { host, hostname } = new URL(referrer);
      if (host !== ownHost) source = hostname.replace(/^www\./, "");
    } catch {
      // Not a web address, so treat the visit as direct.
    }
  }
  return { event, label: typeof label === "string" ? label.slice(0, 120) : "", source: source.slice(0, 80) };
}

const secret = () => process.env.SESSION_SECRET || process.env.DATABASE_URL || "";

/** Who this is for today only, worked out without storing anything in the browser. */
function anonymousId(headers: Headers) {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE }).format(new Date());
  return createHmac("sha256", `${secret()}:${day}`)
    .update(`${clientIp(headers)}|${headers.get("user-agent")}`)
    .digest("hex")
    .slice(0, 32);
}

/** Who this is on every visit, for people who accepted the cookie set in src/lib/consent.ts. */
function knownId(headers: Headers) {
  const id = headers.get("cookie")?.match(/(?:^|;\s*)visitor_id=([0-9a-f]{32})(?:;|$)/)?.[1];
  return id ? createHmac("sha256", secret()).update(id).digest("hex").slice(0, 32) : null;
}

export async function recordVisit(visit: VisitInput, headers: Headers) {
  const known = knownId(headers);
  await db().query(
    "insert into visits (visitor, known, event, label, source, country, device) values ($1, $2, $3, $4, $5, $6, $7)",
    [
      known ?? anonymousId(headers),
      known !== null,
      visit.event,
      visit.label,
      visit.source,
      countryFrom(headers),
      deviceFrom(headers.get("user-agent") ?? ""),
    ],
  );
}

/** Moves what was counted before the visitor accepted onto their cookie, so they are not counted twice. */
export async function rememberVisitor(headers: Headers) {
  const known = knownId(headers);
  if (known) await db().query("update visits set visitor = $1, known = true where visitor = $2", [known, anonymousId(headers)]);
}

/** Erases everything counted for a visitor who declined. */
export async function forgetVisitor(headers: Headers) {
  await db().query("delete from visits where visitor = $1 or visitor = $2", [anonymousId(headers), knownId(headers) ?? ""]);
}

export type Day = { day: string; visitors: number; views: number };

/** One row per day for the last 30 days, oldest first, including days with no visits. */
export async function dailyVisits(): Promise<Day[]> {
  const { rows } = await db().query<Day>(
    `select to_char(d.day, 'YYYY-MM-DD') as day,
            count(distinct v.visitor)::int as visitors,
            count(v.id)::int as views
     from generate_series((now() at time zone '${ZONE}')::date - 29, (now() at time zone '${ZONE}')::date, interval '1 day') as d(day)
     left join visits v on v.event = 'view' and (v.created_at at time zone '${ZONE}')::date = d.day::date
     group by d.day order by d.day`,
  );
  return rows;
}

export type Totals = { today: number; week: number; month: number; returning: number };

export async function visitTotals(): Promise<Totals> {
  const since = (days: number) =>
    `count(distinct visitor) filter (where day > (now() at time zone '${ZONE}')::date - ${days})::int`;
  const { rows } = await db().query<Totals>(
    `with seen as (
       select visitor, known, (created_at at time zone '${ZONE}')::date as day
       from visits where event = 'view' and created_at > now() - interval '31 days'
     )
     select ${since(1)} as today, ${since(7)} as week, ${since(30)} as month,
       (select count(*) from (
          select visitor from seen where known group by visitor having count(distinct day) > 1
        ) as again)::int as returning
     from seen`,
  );
  return rows[0];
}

export type Count = { name: string; count: number };

const top = async (sql: string) => (await db().query<Count>(sql)).rows;
const RECENT = "created_at > now() - interval '30 days'";

const topVisitorsBy = (column: "source" | "country" | "device") =>
  top(`select ${column} as name, count(distinct visitor)::int as count from visits
       where event = 'view' and ${RECENT} group by 1 order by 2 desc, 1 limit 8`);

export async function visitBreakdown() {
  const [sources, countries, devices, clicks] = await Promise.all([
    topVisitorsBy("source"),
    topVisitorsBy("country"),
    topVisitorsBy("device"),
    top(`select label as name, count(*)::int as count from visits
         where event = 'click' and ${RECENT} group by 1 order by 2 desc, 1 limit 12`),
  ]);
  return { sources, countries, devices, clicks };
}

export type Visit = VisitInput & { id: number; country: string; device: string; createdAt: Date };

export async function recentVisits(): Promise<Visit[]> {
  const { rows } = await db().query<Visit>(
    `select id, event, label, source, country, device, created_at as "createdAt"
     from visits order by created_at desc, id desc limit 25`,
  );
  return rows;
}
