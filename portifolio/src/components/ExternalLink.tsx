import { ArrowUpRight } from "lucide-react";

/** `about` tells screen readers which item a repeated label belongs to. */
export default function ExternalLink({ href, text, about }: { href: string; text: string; about: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track={`${text}: ${about}`}
      className="text-link inline-flex items-center gap-1 font-semibold"
    >
      {text}
      <span className="sr-only"> for {about}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
