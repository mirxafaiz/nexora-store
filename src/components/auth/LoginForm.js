"use client";

import { useActionState } from "react";
import Link from "next/link";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { login } from "@/app/actions/auth";

export default function LoginForm({ next, notice }) {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {notice && <FormMessage type="error">{notice}</FormMessage>}
      <FormMessage>{state?.message}</FormMessage>
      <input type="hidden" name="next" value={next} />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        defaultValue={state?.values?.email}
        error={state?.errors?.email}
        required
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        error={state?.errors?.password}
        required
      />
      <p className="-mt-2 text-right text-sm">
        <Link href="/forgot-password" className="font-semibold text-ship-gray underline-offset-4 hover:text-brand hover:underline">
          Forgot password?
        </Link>
      </p>
      <button
        type="submit"
        disabled={pending}
        className="h-13 w-full rounded-full bg-brand text-base font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Logging in…" : "Log In"}
      </button>
      <p className="text-center text-sm text-ship-gray">
        New to NEXORA?{" "}
        <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-semibold text-ink underline underline-offset-4 hover:text-brand">
          Create an account
        </Link>
      </p>
    </form>
  );
}
