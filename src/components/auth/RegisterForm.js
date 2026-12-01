"use client";

import { useActionState } from "react";
import Link from "next/link";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { register } from "@/app/actions/auth";

export default function RegisterForm({ next }) {
  const [state, formAction, pending] = useActionState(register, null);

  if (state?.success) {
    return <FormMessage type="success">{state.success}</FormMessage>;
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <FormMessage>{state?.message}</FormMessage>
      <input type="hidden" name="next" value={next} />
      <FormField
        label="Full name"
        name="fullName"
        autoComplete="name"
        placeholder="e.g. Ali Khan"
        defaultValue={state?.values?.fullName}
        error={state?.errors?.fullName}
        required
      />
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
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters"
          error={state?.errors?.password}
          required
        />
        <FormField
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          error={state?.errors?.confirmPassword}
          required
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-13 w-full rounded-full bg-brand text-base font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Creating account…" : "Create Account"}
      </button>
      <p className="text-center text-sm text-ship-gray">
        Already have an account?{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-ink underline underline-offset-4 hover:text-brand">
          Log in
        </Link>
      </p>
    </form>
  );
}
