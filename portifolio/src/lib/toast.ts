"use client";

import { useSyncExternalStore } from "react";

export type Toast = { id: number; kind: "success" | "error"; text: string };

const NONE: Toast[] = [];
let toasts = NONE;
let nextId = 1;
const listeners = new Set<() => void>();

function set(next: Toast[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

const show = (kind: Toast["kind"]) => (text: string) =>
  // The same text again replaces the old one, and only the latest three stay.
  set([...toasts.filter((toast) => toast.text !== text), { id: nextId++, kind, text }].slice(-3));

export const toast = { success: show("success"), error: show("error") };

export const dismiss = (id: number) => set(toasts.filter((item) => item.id !== id));

export const useToasts = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => toasts,
    () => NONE,
  );
