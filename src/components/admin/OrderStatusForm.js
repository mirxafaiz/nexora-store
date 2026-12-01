"use client";

import { useActionState } from "react";
import { updateOrderStatus } from "@/app/actions/admin";
import { ORDER_STATUSES } from "@/lib/orderStatus";

// Dropdown + "Update" button to move an order to its next step.
export default function OrderStatusForm({ orderId, status }) {
  const [state, formAction, pending] = useActionState(updateOrderStatus, null);
  const id = `status-${orderId}`;

  if (status === "cancelled") {
    return <p className="text-sm text-ship-gray">Cancelled orders are locked. Their items went back into stock.</p>;
  }

  return (
    <form key={`${status}-${state?.nonce ?? ""}`} action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="orderId" value={orderId} />
      <label htmlFor={id} className="text-sm font-semibold">
        Status
      </label>
      <select
        id={id}
        name="status"
        defaultValue={status}
        className="h-10 rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold capitalize outline-none focus:border-ink focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        {ORDER_STATUSES.map((s) => (
          // A delivered order can't be cancelled (the database refuses it too).
          <option key={s} value={s} disabled={status === "delivered" && s === "cancelled"}>
            {s}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={pending}
        className="h-10 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-mine-shaft disabled:opacity-60"
      >
        {pending ? "Saving…" : "Update"}
      </button>
      <p aria-live="polite" className={`w-full text-xs font-medium sm:w-auto ${state?.message ? "text-brand" : "text-ship-gray"}`}>
        {state?.message ?? state?.success ?? ""}
      </p>
    </form>
  );
}
