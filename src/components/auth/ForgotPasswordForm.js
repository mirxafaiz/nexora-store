"use client";

import { useActionState } from "react";
import Link from "next/link";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { requestPasswordReset } from "@/app/actions/auth";

// "Forgot password?": asks for the email and sends a reset link.
export default function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, null);

  if (state?.success) {
    return (
      <div className="space-y-5">
        <FormMessage type="success">{state.success}</FormMessage>
        <BackToLogin />
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <FormMessage>{state?.message}</FormMessage>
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
      <button
        type="submit"
        disabled={pending}
        className="h-13 w-full rounded-full bg-brand text-base font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send Reset Link"}
      </button>
      <BackToLogin />
    </form>
  );
}

function BackToLogin() {
  return (
    <p className="text-center text-sm text-ship-gray">
      Remembered it?{" "}
      <Link href="/login" className="font-semibold text-ink underline underline-offset-4 hover:text-brand">
        Back to log in
      </Link>
    </p>
  );
}
