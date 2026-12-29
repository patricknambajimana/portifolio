"use client";

import { useEffect } from "react";
import { getChoice } from "@/src/lib/consent";

const OWNER_KEY = "portfolio-owner";
let counted = false;

function isOwner() {
  try {
    return localStorage.getItem(OWNER_KEY) === "1";
  } catch {
    return false;
  }
}

export async function sendVisit(event: "view" | "click" | "accept" | "decline", label = "") {
  if (isOwner() || (getChoice() === "declined" && event !== "decline")) return;
  const body = JSON.stringify({
    event,
    label,
    referrer: document.referrer,
    campaign: new URLSearchParams(location.search).get("utm_source") ?? "",
  });
  // keepalive lets the request finish when the click leaves the page.
  try {
    await fetch("/api/visit", { method: "POST", body, keepalive: true, signal: AbortSignal.timeout(4000) });
  } catch {
    // Counting must never get in a visitor's way.
  }
}

/** Counts the page view, and clicks on any link that has a data-track name. */
export function VisitCounter() {
  useEffect(() => {
    if (!counted) {
      counted = true;
      sendVisit("view");
    }
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = (event.target as Element).closest<HTMLElement>("[data-track]");
      if (link) sendVisit("click", link.dataset.track);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);
  return null;
}

/** Rendered in the dashboard, so the owner's own browser is not counted as a visitor. */
export function MarkOwner() {
  useEffect(() => {
    try {
      localStorage.setItem(OWNER_KEY, "1");
    } catch {
      // Storage is blocked; the owner's visits will be counted.
    }
  }, []);
  return null;
}
