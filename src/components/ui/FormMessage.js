import { CircleCheck, CircleExclamationPoint } from "lucide-react";

// Box for a whole-form message (error in orange, success in black).
export default function FormMessage({ type = "error", children }) {
  if (!children) return null;
  const success = type === "success";
  const Icon = success ? CircleCheck : CircleExclamationPoint;
  return (
    <p
      role={success ? "status" : "alert"}
      className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
        success ? "bg-alabaster text-ink" : "bg-brand/10 text-brand"
      }`}
    >
      <Icon size={18} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
