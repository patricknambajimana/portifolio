"use client";

import { useState } from "react";
import { parseMessage, type MessageErrors } from "@/src/lib/validation";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; text: string };

export default function ContactForm() {
  const [errors, setErrors] = useState<MessageErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function showErrors(form: HTMLFormElement, found: MessageErrors) {
    setErrors(found);
    setStatus({ kind: "idle" });
    const first = (["name", "email", "message"] as const).find((key) => found[key]);
    if (first) form.querySelector<HTMLElement>(`#${first}`)?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = parseMessage(values);
    if (!parsed.ok) return showErrors(form, parsed.errors);

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        form.reset();
        return setStatus({ kind: "sent" });
      }
      const result = await response.json().catch(() => ({}));
      if (result.errors) return showErrors(form, result.errors);
      setStatus({ kind: "failed", text: result.error ?? "Your message was not sent. Please email me instead." });
    } catch {
      setStatus({ kind: "failed", text: "Your message was not sent. Check your connection and try again." });
    }
  }

  const control = (key: keyof MessageErrors) => ({
    id: key,
    name: key,
    className: "field",
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field id="name" label="Your name" error={errors.name}>
        <input {...control("name")} type="text" autoComplete="name" />
      </Field>
      <Field id="email" label="Your email" error={errors.email}>
        <input {...control("email")} type="email" autoComplete="email" />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea {...control("message")} rows={6} />
      </Field>
      {/* Trap for bots: hidden from people, rejected by the API when filled in. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" disabled={status.kind === "sending"} className="button button-solid">
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="min-h-6 font-semibold">
        {status.kind === "sent" && "Message sent. Thank you, I will reply by email."}
        {status.kind === "failed" && <span className="text-alert">{status.text}</span>}
      </p>
    </form>
  );
}

type FieldProps = { id: string; label: string; error?: string; children: React.ReactNode };

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-alert">
          {error}
        </p>
      )}
    </div>
  );
}
