import { requireAdmin } from "@/src/lib/auth";
import { listMessages } from "@/src/lib/messages";
import { removeMessage, toggleRead } from "../../actions";
import DeleteButton from "../../DeleteButton";
import { shortDate } from "../format";

export default async function MessagesPage() {
  await requireAdmin();
  const messages = await listMessages();

  return (
    <>
      <h1 className="display text-4xl">Messages</h1>
      {messages.length === 0 ? (
        <p className="glass mt-8 p-6 text-muted">
          No messages yet. They arrive here when someone uses your contact form.
        </p>
      ) : (
        <ul className="mt-8 max-w-3xl space-y-4">
          {messages.map((message) => (
            <li key={message.id} className="glass p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h2 className="min-w-0 break-words text-lg font-bold">
                  {message.name}
                  {!message.readAt && (
                    <span className="ml-3 rounded-full bg-sun px-2.5 py-0.5 text-xs text-deep">New</span>
                  )}
                </h2>
                <time dateTime={message.createdAt.toISOString()} className="text-sm text-muted">
                  {shortDate(message.createdAt)}
                </time>
              </div>
              <p className="break-all text-muted">{message.email}</p>
              <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed">{message.body}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href={`mailto:${encodeURIComponent(message.email)}`} className="button button-solid">
                  Reply<span className="sr-only"> to {message.name}</span>
                </a>
                <form action={toggleRead}>
                  <input type="hidden" name="id" value={message.id} />
                  <input type="hidden" name="read" value={String(!message.readAt)} />
                  <button type="submit" className="button">
                    {message.readAt ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <form action={removeMessage} className="ml-auto">
                  <input type="hidden" name="id" value={message.id} />
                  <DeleteButton what={`the message from ${message.name}`} />
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
