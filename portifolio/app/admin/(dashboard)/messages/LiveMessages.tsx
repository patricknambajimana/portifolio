"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createRealtimeClient, type SealedLiveQuery } from "@neon/realtime/client";
import { RealtimeProvider, useLiveQuery } from "@neon/realtime-react";
import type { Message } from "@/src/lib/messages";
import MessageList from "./MessageList";

type Props = { sealedQuery: SealedLiveQuery<Message>; initial: Message[] };

export default function LiveMessages({ url, ...props }: Props & { url: string }) {
  const [client] = useState(() => createRealtimeClient({ url }));
  return (
    <RealtimeProvider client={client}>
      <Subscribed {...props} />
    </RealtimeProvider>
  );
}

function Subscribed({ sealedQuery, initial }: Props) {
  // Every server render sends a new object for the same query. Keeping the first avoids a restart.
  const [query] = useState(sealedQuery);
  const signedOut = useRef(false);

  const refreshQuery = useCallback(async () => {
    if (signedOut.current) throw new Error("Signed out");
    const response = await fetch("/admin/messages/live", { method: "POST", cache: "no-store" });
    if (response.status === 401) {
      signedOut.current = true;
      // A full page load, so the messages do not stay in memory.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin/login");
    }
    if (!response.ok) throw new Error(`Could not renew the live query (${response.status})`);
    return (await response.json()) as SealedLiveQuery<Message>;
  }, []);

  const { data, status } = useLiveQuery(query, { initialData: initial, refreshQuery });
  const messages = data ?? initial;

  // The unread count in the menu is rendered on the server, so ask for it again when it changes.
  const router = useRouter();
  const unread = messages.filter((message) => !message.readAt).length;
  const shown = useRef(unread);
  useEffect(() => {
    if (shown.current === unread) return;
    shown.current = unread;
    router.refresh();
  }, [unread, router]);

  return (
    <>
      <p role="status" className="mt-2 text-muted">
        {status === "live" && "Live. New messages appear here on their own."}
        {status === "connecting" && "Connecting to live updates."}
        {status === "stale" && "Reconnecting to live updates."}
        {status === "error" && "Live updates stopped. Reload the page to start them again."}
      </p>
      <MessageList messages={messages} />
    </>
  );
}
