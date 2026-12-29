"use client";

import { useEffect, useState } from "react";
import { CircleCheck, TriangleAlert, X } from "lucide-react";
import { dismiss, useToasts, type Toast } from "@/src/lib/toast";

/** Short messages at the top of the screen. Successes leave on their own; errors wait to be closed. */
export default function Toaster() {
  const toasts = useToasts();
  return (
    <div
      role="region"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-50"
    >
      <ul aria-live="polite" className="mx-auto grid max-w-md gap-2">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </ul>
    </div>
  );
}

function ToastItem({ toast: { id, kind, text } }: { toast: Toast }) {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || kind === "error") return;
    const timer = setTimeout(() => dismiss(id), 5000);
    return () => clearTimeout(timer);
  }, [held, id, kind]);

  const Icon = kind === "error" ? TriangleAlert : CircleCheck;
  return (
    <li
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="toast glass pointer-events-auto flex items-center gap-3 rounded-2xl bg-deep py-1.5 pl-4 pr-1.5"
    >
      <Icon size={20} aria-hidden="true" className={`shrink-0 ${kind === "error" ? "text-alert" : "text-sun"}`} />
      <p className="min-w-0 flex-1 break-words py-1.5 font-semibold">
        {kind === "error" && <span className="sr-only">Error: </span>}
        {text}
      </p>
      <button
        type="button"
        onClick={() => dismiss(id)}
        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-muted hover:bg-white/10 hover:text-text"
      >
        <X size={18} aria-hidden="true" />
        <span className="sr-only">Close</span>
      </button>
    </li>
  );
}
