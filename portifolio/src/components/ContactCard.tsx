"use client";

import { Mail, Github, Linkedin, Instagram, Phone, Copy, ExternalLink, Send } from "lucide-react";
import { useState } from "react";

const contacts = [
  {
    icon: Mail,
    title: "Email",
    value: "patricknambajimana6@gmail.com",
    actions: [
      { type: "copy", label: "Copy", payloadKey: "value" },
      { type: "link", label: "Send Email", href: (v: string) => `mailto:${v}` },
    ],
  },
  {
    icon: Github,
    title: "GitHub",
    value: "github.com/patricknambajimana",
    actions: [
      { type: "link", label: "Open", href: () => "https://github.com/patricknambajimana" },
      { type: "copy", label: "Copy", payloadKey: "value" },
    ],
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "linkedin/patricknambaijimana",
    actions: [
      { type: "copy", label: "Copy", payloadKey: "value" },
    ],
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "Mr Patrick",
    actions: [
      { type: "copy", label: "Copy", payloadKey: "value" },
    ],
  },
  {
    icon: Phone,
    title: "WhatsApp",
    value: "0781138331",
    actions: [
      { type: "copy", label: "Copy", payloadKey: "value" },
      { type: "link", label: "Open WhatsApp", href: (v: string) => `https://wa.me/${v}` },
    ],
  },
];

function ActionButton({
  type,
  label,
  onClick,
  ariaLabel,
}: {
  type: "copy" | "link";
  label: string;
  onClick: () => void;
  ariaLabel: string;
}) {
  const Icon = type === "copy" ? Copy : ExternalLink;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="flex items-center gap-1 rounded-full border border-cyan-700/60 px-3 py-1 text-xs font-medium text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-1 focus-visible:ring-offset-cyan-950"
    >
      <Icon size={14} /> {label}
    </button>
  );
}

export default function ContactCard() {
  const [toast, setToast] = useState<string | null>(null);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast("Copied to clipboard");
      setTimeout(() => setToast(null), 1200);
    } catch (e) {
      setToast("Copy failed");
      setTimeout(() => setToast(null), 1200);
    }
  };

  const handleLink = (href: string) => {
    window.open(href, "_blank");
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-3xl rounded-3xl border border-cyan-800 bg-cyan-950/60 p-6 shadow-xl shadow-cyan-900/40"
      aria-labelledby="contact-title"
    >
      <header className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Get in touch</p>
          <h2 id="contact-title" className="text-2xl font-semibold text-cyan-100">Contact</h2>
          <p className="text-sm text-slate-200/70">Quick actions: copy, open links, or start a message.</p>
        </div>
        <span className="rounded-full border border-cyan-700 px-4 py-1 text-xs font-medium text-cyan-200">
          Typically replies within a day
        </span>
      </header>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 rounded-lg border border-emerald-700 bg-emerald-900/40 px-3 py-2 text-sm text-emerald-100"
        >
          {toast}
        </div>
      )}

      <ul className="space-y-4">
        {contacts.map(({ icon: Icon, title, value, actions }) => (
          <li
            key={title}
            className="group flex items-start justify-between gap-4 rounded-xl border border-cyan-800 bg-cyan-900/30 p-4 transition hover:border-cyan-500"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-cyan-700 bg-cyan-950 p-2 text-cyan-200 group-hover:border-cyan-500">
                <Icon size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-cyan-100">{title}</p>
                <p className="text-sm text-cyan-200/80">{value}</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {actions.map((a) => (
                <ActionButton
                  key={a.label}
                  type={a.type as "copy" | "link"}
                  label={a.label}
                  ariaLabel={`${a.label} ${title}`}
                  onClick={() =>
                    a.type === "copy"
                      ? handleCopy(a.payloadKey ? (a as any)[a.payloadKey] ?? value : value)
                      : handleLink(typeof a.href === "function" ? a.href(value) : (a.href as string))
                  }
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
