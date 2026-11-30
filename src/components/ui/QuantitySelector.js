"use client";

import { Minus, Plus } from "lucide-react";

// − 2 + control. Keeps the number between `min` and `max`.
export default function QuantitySelector({ value, onChange, min = 1, max = 99, size = "md", label = "Quantity" }) {
  const small = size === "sm";
  const button = `grid place-items-center rounded-full transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 ${
    small ? "h-8 w-8" : "h-10 w-10"
  }`;

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex items-center rounded-full bg-alabaster p-1 ${small ? "gap-1" : "gap-2"}`}
    >
      <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus size={small ? 14 : 16} strokeWidth={2} />
      </button>
      <span aria-live="polite" className={`text-center font-bold ${small ? "w-6 text-sm" : "w-8"}`}>
        {value}
      </span>
      <button type="button" className={button} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus size={small ? 14 : 16} strokeWidth={2} />
      </button>
    </div>
  );
}
