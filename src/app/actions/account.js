"use server";

import { refresh } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";

const PHONE = /^\+?[0-9][0-9\s-]{9,15}$/;

// Saves the user's name and phone. The database only allows these two columns
// to be changed, and only on the user's own row (see supabase/policies.sql).
export async function updateProfile(prevState, formData) {
  const user = await getCurrentUser();
  if (!user) return { message: "Please log in again." };

  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const errors = {};
  if (fullName.length < 2) errors.fullName = "Enter your full name.";
  if (phone && !PHONE.test(phone)) errors.phone = "Enter a valid phone number, e.g. +92 300 1234567.";
  if (Object.keys(errors).length) return { errors, values: { fullName, phone } };

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ full_name: fullName, phone: phone || null }).eq("id", user.id);
  if (error) return { message: "Could not save your profile. Please try again.", values: { fullName, phone } };

  refresh();
  return { success: "Profile saved.", values: { fullName, phone } };
}
