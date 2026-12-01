import { Suspense } from "react";
import { Inbox, Reply } from "lucide-react";
import AdminHeading from "@/components/admin/AdminHeading";
import AdminSkeleton from "@/components/admin/AdminSkeleton";
import DeleteMessageButton from "@/components/admin/DeleteMessageButton";
import { getAdminMessages, requireAdmin } from "@/lib/admin";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Messages · Admin" };

// Reads the login cookie and live data, so it sits inside <Suspense>.
async function MessageList() {
  await requireAdmin("/admin/messages");
  const messages = await getAdminMessages();

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-alabaster px-6 py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-brand shadow-sm">
          <Inbox size={28} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-bold">No messages</h2>
        <p className="mt-2 text-sm text-ship-gray">Messages sent from the Contact page will appear here.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {messages.map((m) => (
        <li key={m.id} className="rounded-2xl border border-ink/10 p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-bold">{m.subject}</h2>
              <p className="mt-1 break-words text-sm text-ship-gray">
                {m.name} · {m.email} · {formatDate(m.created_at)}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {/* Opens the admin's email app with a reply already addressed */}
              <a
                href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-mine-shaft"
              >
                <Reply size={16} strokeWidth={1.75} aria-hidden="true" />
                Reply
              </a>
              <DeleteMessageButton id={m.id} from={m.name} />
            </div>
          </div>
          <p className="mt-4 whitespace-pre-line break-words rounded-xl bg-alabaster p-4 text-sm leading-relaxed">{m.message}</p>
        </li>
      ))}
    </ul>
  );
}

export default function AdminMessagesPage() {
  return (
    <>
      <AdminHeading title="Messages" text="Questions sent from the Contact page. Reply by email, then delete when done." />
      <Suspense fallback={<AdminSkeleton rows={3} />}>
        <MessageList />
      </Suspense>
    </>
  );
}
