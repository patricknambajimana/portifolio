"use client";

import { startTransition } from "react";
import type { FormState } from "./actions";

type FieldProps = Omit<React.ComponentProps<"input">, "prefix"> & {
  prefix: string;
  name: string;
  label: string;
  /** Makes it a multi-line field. */
  rows?: number;
};

export function Field({ prefix, name, label, rows, type, ...props }: FieldProps) {
  const id = `${prefix}-${name}`;
  const { defaultValue, required, maxLength, placeholder } = props;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {rows ? (
        <textarea id={id} name={name} rows={rows} className="field" {...{ defaultValue, required, maxLength, placeholder }} />
      ) : (
        <input id={id} name={name} type={type} className="field" {...props} />
      )}
    </div>
  );
}

/** Submits without React's automatic reset, so nothing typed is lost when saving fails. */
export const submitWith = (action: (form: FormData) => void) => (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  startTransition(() => action(form));
};

export function SaveBar({ state, pending, label }: { state: FormState; pending: boolean; label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" disabled={pending} className="button button-solid">
        {pending ? "Saving…" : label}
      </button>
      <p role="status" className="font-semibold">
        {state.error ? <span className="text-alert">{state.error}</span> : state.saved && !pending ? "Saved." : null}
      </p>
    </div>
  );
}
