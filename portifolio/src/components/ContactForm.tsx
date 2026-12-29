"use client";

import { useState } from "react";
import { toast } from "@/src/lib/toast";
import { parseMessage, type MessageErrors } from "@/src/lib/validation";

export default function ContactForm() {
  const [errors, setErrors] = useState<MessageErrors>({});
  const [sending, setSending] = useState(false);

  function showErrors(form: HTMLFormElement, found: MessageErrors) {
    setErrors(found);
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
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        form.reset();
        return toast.success("Message sent. Thank you, I will reply by email.");
      }
      const result = await response.json().catch(() => ({}));
      if (result.errors) return showErrors(form, result.errors);
      toast.error(result.error ?? "Your message was not sent. Please email me instead.");
    } catch {
      toast.error("Your message was not sent. Check your connection and try again.");
    } finally {
      setSending(false);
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
      <button type="submit" disabled={sending} className="button button-solid">
        {sending ? "Sending…" : "Send message"}
      </button>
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
