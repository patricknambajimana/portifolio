"use client";

import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/patricknambajimana",
    color: "hover:text-cyan-300",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
    color: "hover:text-emerald-400",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:patricknambajimana6@gmail.com",
    color: "hover:text-indigo-400",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-cyan-800/60 bg-cyan-950/80 py-8 text-cyan-100 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
          {/* Brand */}
          <div>
            <p className="text-sm font-semibold text-cyan-50">Patrick Nambajimana</p>
            <p className="text-xs text-cyan-200/70">Fullstack Developer</p>
            <p className="mt-2 text-xs text-cyan-200/60">React • TypeScript • Node.js • PostgreSQL • Django</p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-300">Site</p>
            <ul className="space-y-2 text-xs text-cyan-200/80">
              <li>
                <a href="#home" className="transition hover:text-cyan-50">Home</a>
              </li>
              <li>
                <a href="#projects" className="transition hover:text-cyan-50">Projects</a>
              </li>
              <li>
                <a href="#certificates" className="transition hover:text-cyan-50">Certificates</a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-cyan-50">Contact</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-300">Resources</p>
            <ul className="space-y-2 text-xs text-cyan-200/80">
              <li>
                <a href="/cv.pdf" download className="inline-flex items-center gap-1 transition hover:text-cyan-50">
                  Download CV <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://github.com/patricknambajimana" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition hover:text-cyan-50">
                  GitHub <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-300">Connect</p>
            <div className="flex items-center gap-2 sm:gap-3">
              {socialLinks.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className={`rounded-full border border-cyan-700/60 p-2 text-cyan-200 transition ${color}`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-cyan-800/40 pt-6 text-center text-xs text-cyan-200/60">
          <p>&copy; {new Date().getFullYear()} Patrick Nambajimana. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
