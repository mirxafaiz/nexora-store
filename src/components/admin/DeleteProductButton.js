"use client";

import { useActionState } from "react";
import { Trash } from "lucide-react";
import { deleteProduct } from "@/app/actions/admin";

// Delete button with an "Are you sure?" question first.
export default function DeleteProductButton({ id, name }) {
  const [state, formAction, pending] = useActionState(deleteProduct, null);

  function confirmDelete(event) {
    const ok = window.confirm(`Delete "${name}" for good?\n\nPast orders keep its name and price. To only hide it, edit it and untick "Show in shop".`);
    if (!ok) event.preventDefault();
  }

  return (
    <form action={formAction} onSubmit={confirmDelete}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={`Delete ${name}`}
        title="Delete"
        className="grid h-9 w-9 place-items-center rounded-full text-ship-gray transition-colors hover:bg-brand/10 hover:text-brand disabled:opacity-50"
      >
        <Trash size={17} strokeWidth={1.75} aria-hidden="true" />
      </button>
      {state?.message && (
        <p role="alert" className="mt-1 text-xs font-medium text-brand">
          {state.message}
        </p>
      )}
    </form>
  );
}
