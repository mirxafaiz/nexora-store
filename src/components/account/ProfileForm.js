"use client";

import { useActionState } from "react";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { updateProfile } from "@/app/actions/account";

export default function ProfileForm({ profile }) {
  const [state, formAction, pending] = useActionState(updateProfile, null);
  const values = state?.values ?? { fullName: profile.fullName, phone: profile.phone };

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <FormMessage>{state?.message}</FormMessage>
      <FormMessage type="success">{state?.success}</FormMessage>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" name="fullName" autoComplete="name" defaultValue={values.fullName} error={state?.errors?.fullName} />
        <FormField
          label="Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+92 300 1234567"
          defaultValue={values.phone}
          error={state?.errors?.phone}
        />
      </div>
      <FormField label="Email" name="email" defaultValue={profile.email} disabled hint="Your login email can't be changed here." />
      <button
        type="submit"
        disabled={pending}
        className="h-11 rounded-full bg-ink px-8 text-sm font-semibold text-white transition-colors hover:bg-mine-shaft disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}
