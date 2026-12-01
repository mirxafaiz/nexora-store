import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import ProfileForm from "@/components/account/ProfileForm";
import { getProfile } from "@/lib/auth";

export const metadata = { title: "My Account" };

// Reads the login cookie, so it sits inside <Suspense>.
async function ProfileSection() {
  const profile = await getProfile();
  if (!profile) redirect("/login?next=/account");

  return (
    <>
      <h1 className="text-[28px] font-bold leading-tight md:text-[36px]">
        Hello, {profile.fullName.split(" ")[0] || "there"} 👋
      </h1>
      <p className="mt-2 text-ship-gray">Manage your details. These are used to pre-fill checkout.</p>
      {profile.role === "admin" && (
        <Link
          href="/admin"
          className="glow-panel mt-6 flex items-center gap-4 rounded-2xl p-5 text-white transition-transform hover:-translate-y-0.5"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
            <ShieldCheck size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold">Admin Dashboard</span>
            <span className="block text-sm text-white/70">Manage products, stock and orders.</span>
          </span>
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      )}
      <section className="mt-8 rounded-2xl border border-ink/10 p-6 md:p-8">
        <h2 className="mb-6 text-lg font-bold">Profile details</h2>
        <ProfileForm profile={profile} />
      </section>
    </>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-alabaster" aria-hidden="true" />}>
      <ProfileSection />
    </Suspense>
  );
}
