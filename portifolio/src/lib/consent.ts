"use client";

import { useSyncExternalStore } from "react";

/** Must match the cookie read in src/lib/visits.ts. */
const COOKIE = "visitor_id";
const DECLINED_KEY = "cookies-declined";
const SIX_MONTHS = 60 * 60 * 24 * 182;

export type Choice = "accepted" | "declined" | "undecided";

const listeners = new Set<() => void>();
let reopened = false;
// Used when the browser blocks storage, so the banner still goes away for this visit.
let memory: Choice = "undecided";

export function getChoice(): Choice {
  if (document.cookie.split("; ").some((cookie) => cookie.startsWith(`${COOKIE}=`))) return "accepted";
  try {
    if (localStorage.getItem(DECLINED_KEY) === "1") return "declined";
  } catch {
    // Fall back to memory.
  }
  return memory;
}

const setCookie = (value: string, maxAge: number) => {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
};

function rememberDeclined(declined: boolean) {
  try {
    if (declined) localStorage.setItem(DECLINED_KEY, "1");
    else localStorage.removeItem(DECLINED_KEY);
  } catch {
    // Storage is blocked; `memory` covers this visit.
  }
}

const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

const changed = () => listeners.forEach((listener) => listener());

export function accept() {
  if (getChoice() !== "accepted") setCookie(randomId(), SIX_MONTHS);
  rememberDeclined(false);
  memory = "accepted";
  reopened = false;
  changed();
}

export function decline() {
  setCookie("", 0);
  rememberDeclined(true);
  memory = "declined";
  reopened = false;
  changed();
}

export function reopenChoice() {
  reopened = true;
  changed();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Whether to show the banner. False on the server, so it never flashes for people who already chose. */
export const useBannerOpen = () =>
  useSyncExternalStore(
    subscribe,
    () => reopened || getChoice() === "undecided",
    () => false,
  );
