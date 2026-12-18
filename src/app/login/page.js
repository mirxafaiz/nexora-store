import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import AuthFormSkeleton from "@/components/auth/AuthFormSkeleton";
import LoginForm from "@/components/auth/LoginForm";
import { safeNext } from "@/lib/auth";
import { NOINDEX } from "@/lib/site";

export const metadata = { title: "Log In", robots: NOINDEX };

// Reads ?next=/checkout from the address, so it sits inside <Suspense>.
async function LoginContent({ searchParams }) {
  const params = await searchParams;
  const next = safeNext(params?.next);
  const notice = params?.error === "confirm" ? "That email link is invalid or has expired. Please try again." : null;
  return <LoginForm next={next} notice={notice} />;
}

export default function LoginPage({ searchParams }) {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to check out faster and see your orders.">
      <Suspense fallback={<AuthFormSkeleton />}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}
