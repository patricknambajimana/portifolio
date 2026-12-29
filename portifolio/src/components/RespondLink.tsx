"use client";

/** Goes to the contact form and starts the message, unless the visitor has already written one. */
export default function RespondLink({ title }: { title: string }) {
  return (
    <a
      href="#contact"
      className="text-link font-semibold"
      onClick={() => {
        const message = document.querySelector<HTMLTextAreaElement>("#message");
        if (message && !message.value) message.value = `About your request "${title}":\n\n`;
      }}
    >
      Respond<span className="sr-only"> to {title}</span>
    </a>
  );
}
