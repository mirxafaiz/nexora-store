"use server";

import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Saves a message from the Contact page into the contact_messages table.
// Admins read them in /admin/messages.
export async function sendMessage(prevState, formData) {
  // "website" is a hidden trap field: people never see it, but spam bots fill it in.
  if (String(formData.get("website") ?? "")) return { success: true };

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    subject: String(formData.get("subject") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors = {};
  if (values.name.length < 2 || values.name.length > 80) errors.name = "Enter your name.";
  if (!EMAIL.test(values.email) || values.email.length > 120) errors.email = "Enter a valid email address.";
  if (values.subject.length < 3 || values.subject.length > 120) errors.subject = "Add a short subject (3–120 characters).";
  if (values.message.length < 10 || values.message.length > 2000) errors.message = "Write a message of 10–2000 characters.";
  if (Object.keys(errors).length) return { errors, values };

  const user = await getCurrentUser();
  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({ ...values, user_id: user?.id ?? null });
  if (error) {
    const limited = /Too many/.test(error.message);
    return {
      message: limited
        ? "You've sent several messages recently. Please wait an hour before sending another."
        : "Sorry, your message couldn't be sent. Please try again.",
      values,
    };
  }

  return { success: true };
}
