"use client";

import { useActionState } from "react";
import { CircleCheck } from "lucide-react";
import FormField from "@/components/ui/FormField";
import FormMessage from "@/components/ui/FormMessage";
import { sendMessage } from "@/app/actions/contact";

// The "Send us a message" form on /contact.
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, null);
  const values = state?.values ?? {};
  const errors = state?.errors ?? {};

  if (state?.success) {
    return (
      <div role="status" className="flex flex-col items-center rounded-2xl bg-alabaster px-6 py-14 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-brand shadow-sm">
          <CircleCheck size={28} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-bold">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm text-ship-gray">Thanks for getting in touch. We usually reply within one working day.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <FormMessage>{state?.message}</FormMessage>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Your name" name="name" autoComplete="name" defaultValue={values.name} error={errors.name} maxLength={80} />
        <FormField label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={values.email} error={errors.email} />
      </div>
      <FormField label="Subject" name="subject" placeholder="e.g. Question about delivery" defaultValue={values.subject} error={errors.subject} maxLength={120} />
      <FormField as="textarea" label="Message" name="message" rows={6} defaultValue={values.message} error={errors.message} maxLength={2000} />

      {/* Spam trap: hidden from people and screen readers; bots that fill it in are ignored */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="h-13 w-full rounded-full bg-brand px-8 text-base font-semibold text-white transition-all hover:brightness-95 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
