"use client";

import { startTransition } from "react";
import { MAX_FILE_BYTES } from "@/src/lib/files";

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

type FileFieldProps = { id: string; name: string; label: string; accept: string; required?: boolean };

export function FileField({ id, label, ...props }: FileFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="file"
        {...props}
        onChange={({ target }) => {
          // Stops the form from being sent, and tells the user why, before a long upload.
          const tooBig = (target.files?.[0]?.size ?? 0) > MAX_FILE_BYTES;
          target.setCustomValidity(tooBig ? `Choose a file smaller than ${MAX_FILE_BYTES / 1_000_000} MB.` : "");
          target.reportValidity();
        }}
        className="field file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white/15 file:px-3 file:py-1 file:font-semibold file:text-text"
      />
    </div>
  );
}

type SaveButtonProps = { pending: boolean; label: string; /** Percent of the file sent so far. */ sent?: number | null };

export function SaveButton({ pending, label, sent = null }: SaveButtonProps) {
  return (
    <button type="submit" disabled={pending} className="button button-solid">
      {!pending ? label : sent === null ? "Saving…" : `Uploading ${sent}%`}
    </button>
  );
}
