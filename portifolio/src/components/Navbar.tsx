import Link from "next/link";
import React from "react";
const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#certificates", label: "Certificates" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-cyan-950/70 border-b border-cyan-800/60 shadow-md shadow-cyan-900/40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-cyan-100">
        <Link href="/#home" className="flex items-center gap-2 text-lg font-semibold">
          <span className="rounded-lg border border-cyan-700 bg-cyan-900 px-2 py-1 text-xs font-bold uppercase tracking-[0.25em] text-cyan-200">PN</span>
          <div className="leading-tight">
            <p className="text-sm text-cyan-300/80">Fullstack Developer</p>
            <p className="text-base font-semibold">Patrick Nambajimana</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={false}
                  className="rounded-full px-3 py-1 text-cyan-100 transition hover:text-cyan-50 hover:bg-cyan-800/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              prefetch={false}
              className="rounded-full border border-cyan-600 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50"
            >
              Contact
            </Link>
            <Link
              href="/cv.pdf"
              className="rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow shadow-cyan-900/40 transition hover:translate-y-[1px] hover:shadow-md"
              download
            >
              Download CV
            </Link>
          </div>
        </div>

        {/* Mobile placeholder: simple CV + contact buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/Patrick Nambajimana – Curriculum Vitae.pdf"
            download
            className="rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 px-3 py-2 text-xs font-semibold text-slate-950 shadow shadow-cyan-900/40"
          >
            CV
          </Link>
          <Link
            href="/#contact"
            prefetch={false}
            className="rounded-full border border-cyan-600 px-3 py-2 text-xs font-semibold text-cyan-100"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
