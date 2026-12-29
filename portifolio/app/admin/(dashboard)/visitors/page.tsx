import { requireAdmin } from "@/src/lib/auth";
import { dailyVisits, recentVisits, visitBreakdown, visitTotals, type Count, type Visit } from "@/src/lib/visits";
import { shortDate } from "../format";
import VisitorsChart from "./VisitorsChart";

const regions = new Intl.DisplayNames("en", { type: "region" });
const country = (code: string) => (code ? (regions.of(code) ?? code) : "Unknown country");
const source = (name: string) => name || "Direct or unknown";

export default async function VisitorsPage() {
  await requireAdmin();
  const [days, totals, breakdown, recent] = await Promise.all([
    dailyVisits(),
    visitTotals(),
    visitBreakdown(),
    recentVisits(),
  ]);
  const periods = [
    ["Today", totals.today],
    ["Last 7 days", totals.week],
    ["Last 30 days", totals.month],
    ["Came back", totals.returning],
  ] as const;

  return (
    <>
      <h1 className="display text-4xl">Visitors</h1>
      <p className="mt-2 max-w-[70ch] text-muted">
        Your own visits are left out in any browser where you have opened this dashboard. Visitors who decline
        cookies are not counted. Those who have not chosen are counted again if they come back on another day.
      </p>

      <section className="glass mt-8 p-6">
        <h2 className="display text-xl">Visitors per day</h2>
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-4 sm:gap-x-12">
          {periods.map(([label, count]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-muted">{label}</dt>
              <dd className="text-3xl font-bold">{count.toLocaleString("en")}</dd>
            </div>
          ))}
        </dl>
        <VisitorsChart days={days} />
      </section>

      <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
        <Counts title="Where they came from" unit="Visitors" rows={breakdown.sources} name={source} />
        <Counts title="What they clicked" unit="Clicks" rows={breakdown.clicks} name={(label) => label || "Other link"} />
        <Counts title="Countries" unit="Visitors" rows={breakdown.countries} name={country} />
        <Counts title="Devices" unit="Visitors" rows={breakdown.devices} name={(device) => device} />
      </div>

      <section className="glass mt-6 p-6">
        <h2 className="display text-xl">Latest activity</h2>
        {recent.length === 0 ? (
          <p className="mt-4 text-muted">Nothing yet. Visits show here as soon as someone opens your site.</p>
        ) : (
          <ul className="mt-4">
            {recent.map((visit) => (
              <li key={visit.id} className="flex flex-wrap justify-between gap-x-6 border-t border-line py-3">
                <p className="min-w-0 break-words">
                  <span className="font-semibold">{describe(visit)}</span>
                  <span className="block text-sm text-muted">
                    {visit.device}, {country(visit.country)}
                  </span>
                </p>
                <time dateTime={visit.createdAt.toISOString()} className="text-sm text-muted">
                  {shortDate(visit.createdAt)}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function describe({ event, label, source: from }: Visit) {
  if (event === "click") return `Clicked ${label || "a link"}`;
  return from ? `Opened your site from ${from}` : "Opened your site";
}

type CountsProps = { title: string; unit: string; rows: Count[]; name: (value: string) => string };

function Counts({ title, unit, rows, name }: CountsProps) {
  return (
    <section className="glass min-w-0 p-6">
      <h2 className="display text-xl">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-4 text-muted">Nothing in the last 30 days.</p>
      ) : (
        <table className="mt-3 w-full text-left">
          <thead className="text-sm text-muted">
            <tr>
              <th className="py-2 font-normal">Last 30 days</th>
              <th className="py-2 text-right font-normal">{unit}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="border-t border-line">
                <th scope="row" className="break-words py-2.5 pr-4 font-semibold">
                  {name(row.name)}
                </th>
                <td className="py-2.5 text-right tabular-nums">{row.count.toLocaleString("en")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
