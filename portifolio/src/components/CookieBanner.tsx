"use client";

import { accept, decline, reopenChoice, useBannerOpen } from "@/src/lib/consent";
import { sendVisit } from "./VisitCounter";

export function CookieBanner() {
  if (!useBannerOpen()) return null;

  return (
    <section
      aria-label="Cookies"
      className="glass frosted fixed inset-x-3 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+4.75rem)] z-20 p-5 sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-sm"
    >
      <h2 className="text-lg font-bold">Can I use a cookie?</h2>
      <p className="mt-1.5 text-muted">
        It only tells me when you come back, so I can count visits. If you decline, your visit is not counted.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="button"
          onClick={async () => {
            // Ask the server to forget this visitor before the cookie that identifies them is gone.
            await sendVisit("decline");
            decline();
          }}
        >
          Decline
        </button>
        <button
          type="button"
          className="button"
          onClick={() => {
            accept();
            sendVisit("accept");
          }}
        >
          Accept
        </button>
      </div>
    </section>
  );
}

export function CookieChoicesButton() {
  return (
    <button type="button" onClick={reopenChoice} className="min-h-11 cursor-pointer hover:text-text">
      Cookie choices
    </button>
  );
}
