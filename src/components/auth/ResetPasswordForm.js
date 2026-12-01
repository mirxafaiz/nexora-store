"use client";

import { useActionState } from "react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { updatePassword } from "@/app/actions/auth";

// Lets the user choose a new password after opening the email link.
export default function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(updatePassword, null);

  if (state?.success) {
    return (
      <div className="space-y-6">
        <FormMessage type="success">Your password has been changed. Use it next time you log in.</FormMessage>
        <Button href="/account" withArrow>
          Go to My Account
        </Button>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <FormMessage>{state?.message}</FormMessage>
      <FormField
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters."
        error={state?.errors?.password}
        required
      />
      <FormField
        label="Repeat new password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        error={state?.errors?.confirmPassword}
        required
      />
      <button
        type="submit"
        disabled={pending}
        className="h-13 w-full rounded-full bg-brand text-base font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save New Password"}
      </button>
    </form>
  );
}
