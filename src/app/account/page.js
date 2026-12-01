import { Suspense } from "react";
import { redirect } from "next/navigation";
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
