import { requireAdmin } from "@/src/lib/auth";
import { realtimeUrl, sealMessages } from "@/src/lib/live-messages";
import { listMessages } from "@/src/lib/messages";
import LiveMessages from "./LiveMessages";
import MessageList from "./MessageList";

export default async function MessagesPage() {
  await requireAdmin();
  const url = realtimeUrl();
  const [messages, sealedQuery] = await Promise.all([listMessages(), url ? sealMessages() : undefined]);

  return (
    <>
      <h1 className="display text-4xl">Messages</h1>
      {url && sealedQuery ? (
        <LiveMessages key={sealedQuery.queryFingerprint} url={url} sealedQuery={sealedQuery} initial={messages} />
      ) : (
        <MessageList messages={messages} />
      )}
    </>
  );
}
