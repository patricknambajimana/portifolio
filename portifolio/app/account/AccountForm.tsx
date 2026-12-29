"use client";

import { useActionState } from "react";
import { signIn, signUp } from "./actions";

export default function AccountForm({ mode }: { mode: "sign-up" | "sign-in" }) {
  const creating = mode === "sign-up";
  const [state, action, pending] = useActionState(creating ? signUp : signIn, {});
  return (
    <form action={action} className="mt-8 space-y-5">
      {creating && (
        <div>
          <label htmlFor="name" className="mb-1.5 block font-semibold">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" required maxLength={100} defaultValue={state.name} className="field" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-1.5 block font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          defaultValue={state.email}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={creating ? "new-password" : "current-password"}
          required
          minLength={creating ? 8 : undefined}
          maxLength={128}
          aria-describedby={creating ? "password-help" : undefined}
          className="field"
        />
        {creating && (
          <p id="password-help" className="mt-1.5 text-sm text-muted">
            At least 8 characters.
          </p>
        )}
      </div>
      <button type="submit" disabled={pending} className="button button-solid w-full">
        {creating ? (pending ? "Creating account…" : "Create account") : pending ? "Signing in…" : "Sign in"}
      </button>
      <p role="alert" className="min-h-6 font-semibold text-alert">
        {state.error}
      </p>
    </form>
  );
}
