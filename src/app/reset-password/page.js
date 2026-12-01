import { Suspense } from "react";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import AuthFormSkeleton from "@/components/auth/AuthFormSkeleton";
import FormMessage from "@/components/ui/FormMessage";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Set New Password", robots: { index: false } };

// The reset email link logs the user in first (via /auth/callback).
// Without that login, the link has expired, so we offer a new one.
async function ResetContent() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="space-y-5">
        <FormMessage>This reset link is invalid or has expired.</FormMessage>
        <Link href="/forgot-password" className="inline-block font-semibold underline underline-offset-4 hover:text-brand">
          Request a new link
        </Link>
      </div>
    );
  }
  return (
    <>
      <p className="mb-6 text-sm text-ship-gray">
        Changing the password for <strong className="text-ink">{user.email}</strong>
      </p>
      <ResetPasswordForm />
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthShell title="Set a new password" subtitle="Choose a password you haven't used here before.">
      <Suspense fallback={<AuthFormSkeleton />}>
        <ResetContent />
      </Suspense>
    </AuthShell>
  );
}
