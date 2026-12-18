import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import AuthFormSkeleton from "@/components/auth/AuthFormSkeleton";
import RegisterForm from "@/components/auth/RegisterForm";
import { safeNext } from "@/lib/auth";
import { NOINDEX } from "@/lib/site";

export const metadata = { title: "Create Account", robots: NOINDEX };

async function RegisterContent({ searchParams }) {
  const params = await searchParams;
  return <RegisterForm next={safeNext(params?.next)} />;
}

export default function RegisterPage({ searchParams }) {
  return (
    <AuthShell title="Create your account" subtitle="Join NEXORA to place orders and track them in one place.">
      <Suspense fallback={<AuthFormSkeleton />}>
        <RegisterContent searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}
