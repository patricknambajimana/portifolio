"use client";

import { useState } from "react";
import type { Day } from "@/src/lib/visits";

const label = (day: string, weekday = false) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    weekday: weekday ? "long" : undefined,
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));

/** The next round number at or above the highest day, always even so the middle line is whole. */
function scaleTop(highest: number) {
  const step = 10 ** Math.floor(Math.log10(Math.max(highest, 1)));
  const nice = [1, 2, 4, 6, 8, 10].map((n) => n * step).find((n) => n >= highest)!;
  return Math.max(2, nice);
}

export default function VisitorsChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const top = scaleTop(Math.max(...days.map((day) => day.visitors)));
  const shown = active === null ? null : days[active];

  return (
    <>
      <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-3" aria-hidden="true">
        <div className="flex h-52 flex-col justify-between text-right text-xs tabular-nums text-muted [&>span]:-my-2">
          <span>{top.toLocaleString("en")}</span>
          <span>{(top / 2).toLocaleString("en")}</span>
          <span>0</span>
        </div>
        <div className="relative h-52" onPointerLeave={() => setActive(null)}>
          <div className="absolute inset-0 flex flex-col justify-between">
            <div className="h-px bg-line" />
            <div className="h-px bg-line" />
            <div className="h-px bg-white/35" />
          </div>
          <div className="absolute inset-0 flex">
            {days.map((day, index) => (
              <div
                key={day.day}
                className="flex min-w-0 flex-1 items-end justify-center px-px"
                onPointerEnter={() => setActive(index)}
                onPointerDown={() => setActive(index)}
              >
                <div
                  className={`w-full max-w-5 rounded-t bg-[#3b9fe0] ${active !== null && active !== index ? "opacity-45" : ""}`}
                  style={{ height: `${(day.visitors / top) * 100}%`, minHeight: day.visitors ? 3 : 0 }}
                />
              </div>
            ))}
          </div>
          {shown && active !== null && (
            <div
              className="pointer-events-none absolute top-0 z-10 w-max rounded-xl border border-line bg-deep px-3 py-2 text-sm shadow-lg"
              style={
                active < days.length / 2
                  ? { left: `${((active + 1) / days.length) * 100}%` }
                  : { right: `${((days.length - active) / days.length) * 100}%` }
              }
            >
              <p className="text-muted">{label(shown.day, true)}</p>
              <p className="font-bold">
                {shown.visitors} {shown.visitors === 1 ? "visitor" : "visitors"}
              </p>
              <p className="text-muted">
                {shown.views} page {shown.views === 1 ? "view" : "views"}
              </p>
            </div>
          )}
        </div>
        <div className="col-start-2 mt-2 flex justify-between text-xs text-muted">
          <span>{label(days[0].day)}</span>
          <span>{label(days[Math.floor(days.length / 2)].day)}</span>
          <span>Today</span>
        </div>
      </div>
      <details className="mt-4">
        <summary className="w-fit cursor-pointer py-2 font-semibold text-sky">Show as a table</summary>
        <div className="max-h-72 overflow-y-auto">
          <table className="w-full max-w-md text-left tabular-nums">
            <thead className="text-sm text-muted">
              <tr>
                <th className="py-2 font-semibold">Day</th>
                <th className="py-2 text-right font-semibold">Visitors</th>
                <th className="py-2 text-right font-semibold">Page views</th>
              </tr>
            </thead>
            <tbody>
              {[...days].reverse().map((day) => (
                <tr key={day.day} className="border-t border-line">
                  <th scope="row" className="py-2 font-normal">
                    {label(day.day)}
                  </th>
                  <td className="py-2 text-right">{day.visitors}</td>
                  <td className="py-2 text-right">{day.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
