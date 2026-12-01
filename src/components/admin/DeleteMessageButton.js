"use client";

import { useActionState } from "react";
import { Trash } from "lucide-react";
import { deleteMessage } from "@/app/actions/admin";

// "Delete" button for a contact message, with an "Are you sure?" question first.
export default function DeleteMessageButton({ id, from }) {
  const [state, formAction, pending] = useActionState(deleteMessage, null);

  function confirmDelete(event) {
    if (!window.confirm(`Delete the message from ${from}? This can't be undone.`)) event.preventDefault();
  }

  return (
    <form action={formAction} onSubmit={confirmDelete} className="flex flex-col items-end">
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-sm font-semibold text-ship-gray transition-colors hover:bg-brand/10 hover:text-brand disabled:opacity-50"
      >
        <Trash size={16} strokeWidth={1.75} aria-hidden="true" />
        Delete
      </button>
      {state?.message && (
        <p role="alert" className="mt-1 text-xs font-medium text-brand">
          {state.message}
        </p>
      )}
    </form>
  );
}
