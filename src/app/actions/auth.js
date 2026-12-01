"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Supabase error messages, reworded for shoppers.
function friendly(message = "") {
  if (/invalid login credentials/i.test(message)) return "Email or password is incorrect.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email first (check your inbox).";
  if (/already registered|already been registered/i.test(message)) return "An account with this email already exists. Try logging in.";
  if (/rate limit/i.test(message)) return "Too many attempts. Please wait a minute and try again.";
  // Supabase's free email service only sends to the project's team (see README).
  if (/not authorized/i.test(message))
    return "We couldn't send the email. This demo store can only email its own team for now.";
  if (/password/i.test(message)) return message;
  return "Something went wrong. Please try again.";
}

export async function login(prevState, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? ""));

  const errors = {};
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";
  if (Object.keys(errors).length) return { errors, values: { email } };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { message: friendly(error.message), values: { email } };

  redirect(next);
}

export async function register(prevState, formData) {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");
  const next = safeNext(String(formData.get("next") ?? ""));
  const values = { fullName, email };

  const errors = {};
  if (fullName.length < 2) errors.fullName = "Enter your full name.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  if (password.length < 8) errors.password = "Use at least 8 characters.";
  if (password !== confirm) errors.confirmPassword = "Passwords don't match.";
  if (Object.keys(errors).length) return { errors, values };

  const origin = (await headers()).get("origin") ?? "http://localhost:3000";
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName }, // saved into profiles by the database trigger
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });
  if (error) return { message: friendly(error.message), values };

  // If email confirmation is ON in Supabase, there is no session yet.
  if (!data.session) {
    return { success: `Almost done! We sent a confirmation link to ${email}. Open it to activate your account.` };
  }
  redirect(next);
}

// Step 1 of "Forgot password?": email a reset link.
// The link goes to /auth/callback, which logs the user in and opens /reset-password.
export async function requestPasswordReset(prevState, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) return { errors: { email: "Enter a valid email address." }, values: { email } };

  const origin = (await headers()).get("origin") ?? "http://localhost:3000";
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });
  if (error) return { message: friendly(error.message), values: { email } };

  // Same answer whether or not the account exists, so nobody can test which emails are registered.
  return { success: `If an account exists for ${email}, we've sent a link to reset your password. Check your inbox and spam folder.` };
}

// Step 2: save the new password (the user is logged in by the email link).
export async function updatePassword(prevState, formData) {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  const errors = {};
  if (password.length < 8) errors.password = "Use at least 8 characters.";
  if (password !== confirm) errors.confirmPassword = "Passwords don't match.";
  if (Object.keys(errors).length) return { errors };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return { message: "This reset link has expired. Please request a new one." };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { message: friendly(error.message) };

  return { success: true };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
