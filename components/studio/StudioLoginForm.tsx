"use client";

import { useActionState } from "react";
import { login } from "@/app/studio/actions";

export function StudioLoginForm({ next = "/studio" }: { next?: string }) {
  const [state, formAction, pending] = useActionState(login, undefined);

  return (
    <form action={formAction} className="card p-6 md:p-8">
      <input type="hidden" name="next" value={next} />

      <div className="flex flex-col gap-2">
        <label
          htmlFor="studio-password"
          style={{ color: "var(--text-primary)", fontFamily: "var(--font-inter)" }}
          className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase"
        >
          Studio password
        </label>
        <input
          id="studio-password"
          name="password"
          type="password"
          required
          maxLength={200}
          autoComplete="current-password"
          autoFocus
          style={{
            backgroundColor: "var(--bg-page)",
            borderColor: "var(--border)",
            color: "var(--text-primary)",
            fontFamily: "var(--font-inter)",
          }}
          className="w-full border px-4 py-3 text-base outline-none transition-colors duration-150
                     focus:border-[var(--accent-terracotta)]"
        />
      </div>

      {state?.error && (
        <p
          role="alert"
          style={{ color: "var(--accent-terracotta)", fontFamily: "var(--font-inter)" }}
          className="mt-4 text-sm"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-primary mt-6 w-full justify-center disabled:opacity-60"
      >
        {pending ? "Checking…" : "Enter studio"}
      </button>

      <p
        style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
        className="mt-5 text-[0.8125rem] leading-relaxed"
      >
        Access is checked on the server. The password is never stored in your
        browser; the session expires after two hours.
      </p>
    </form>
  );
}
