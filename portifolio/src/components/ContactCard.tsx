"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, Instagram, Phone, Copy, ExternalLink } from "lucide-react";
import ContactForm from "@/src/components/ContactForm";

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
      { type: "link", label: "Open", href: () => "https://www.linkedin.com/in/nambaijimana" },
      { type: "copy", label: "Copy", payloadKey: "value" },
    ],
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "Mr Patrick",
    actions: [
      { type: "link", label: "Open", href: () => "https://www.instagram.com" },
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
      className="flex items-center justify-center gap-1 rounded-full border border-cyan-700/60 px-2 py-1 text-xs font-medium text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-1 focus-visible:ring-offset-cyan-950 whitespace-nowrap"
    >
      <Icon size={12} /> <span className="hidden sm:inline">{label}</span><span className="sm:hidden">{label.split(" ")[0]}</span>
    </button>
  );
}

export default function ContactCard() {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1200);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
    } catch (e) {
      showToast("Copy failed");
    }
  };

  const handleLink = (href: string) => {
    window.open(href, "_blank");
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full rounded-3xl border border-cyan-800 bg-cyan-950/60 p-4 shadow-xl shadow-cyan-900/40 sm:max-w-3xl sm:p-6"
      aria-labelledby="contact-title"
    >
      <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Get in touch</p>
          <h2 id="contact-title" className="text-xl font-semibold text-cyan-100 sm:text-2xl">Contact</h2>
          <p className="text-xs text-slate-200/70 sm:text-sm">Quick actions: copy, open links, or start a message.</p>
        </div>
        <span className="w-fit rounded-full border border-cyan-700 px-3 py-1 text-xs font-medium text-cyan-200 whitespace-nowrap">
          Typically replies within a day
        </span>
      </header>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 rounded-lg border border-emerald-700 bg-emerald-900/40 px-3 py-2 text-xs text-emerald-100 sm:text-sm"
        >
          {toast}
        </div>
      )}

      <ul className="space-y-3 sm:space-y-4">
        {contacts.map(({ icon: Icon, title, value, actions }) => (
          <li
            key={title}
            className="group flex flex-col gap-3 rounded-xl border border-cyan-800 bg-cyan-900/30 p-3 transition hover:border-cyan-500 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:p-4"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="rounded-lg border border-cyan-700 bg-cyan-950 p-2 text-cyan-200 group-hover:border-cyan-500 flex-shrink-0">
                <Icon size={18} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-cyan-100">{title}</p>
                <p className="text-xs text-cyan-200/80 break-all sm:text-sm">{value}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto sm:justify-end sm:flex-shrink-0">
              {actions.map((a) => (
                <ActionButton
                  key={a.label}
                  type={a.type as "copy" | "link"}
                  label={a.label}
                  ariaLabel={`${a.label} ${title}`}
                  onClick={() =>
                    a.type === "copy"
                      ? handleCopy(a.payloadKey ? (a as any)[a.payloadKey] ?? value : value)
                      : handleLink(typeof a.href === "function" ? a.href(value) : (a as any).href || "")
                  }
                />
              ))}
            </div>
          </li>
        ))}
      </ul>

      {/* Email Form */}
      <ContactForm onToast={showToast} />
    </section>
  );
}
