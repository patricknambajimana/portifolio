"use client";

import { useActionState, useState } from "react";
import { signIn } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  const [visible, setVisible] = useState(false);
  return (
    <form action={action} className="mt-8 space-y-5">
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="password" className="font-semibold">
            Password
          </label>
          <button
            type="button"
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
            className="text-link cursor-pointer px-1 text-sm font-semibold"
          >
            {visible ? "Hide" : "Show"}
            <span className="sr-only"> password</span>
          </button>
        </div>
        <input
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          required
          aria-invalid={Boolean(state.error)}
          aria-describedby="login-error"
          className="field"
        />
      </div>
      <button type="submit" disabled={pending} className="button button-solid w-full">
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <p id="login-error" role="alert" className="min-h-6 font-semibold text-alert">
        {state.error}
      </p>
    </form>
  );
}
