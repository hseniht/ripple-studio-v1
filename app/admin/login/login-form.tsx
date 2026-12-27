"use client";

import { useActionState } from "react";
import { adminLogin } from "./actions";

type LoginState = { error: string } | { success: true } | null;

async function submitLogin(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  return adminLogin(formData);
}
//  This is the Client Component form. It submits to app/admin/login/actions.ts,
//  which performs server-side password authentication and checks the authenticated user’s profiles.role
export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(submitLogin, null);

  return (
    <form className="admin-form" action={formAction} aria-busy={isPending}>
      <label htmlFor="admin-email">Email address</label>
      <input
        id="admin-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@ripple.studio"
      />
      <label htmlFor="admin-password">Password</label>
      <input
        id="admin-password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        placeholder="Your password"
      />
      {state && "error" in state && (
        <p className="admin-form-error" role="alert">
          {state.error}
        </p>
      )}
      <button
        className="button button-dark form-submit"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
