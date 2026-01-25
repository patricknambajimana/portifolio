"use client";

import SkillsCard from "@/src/components/SkillsCard";
import { TypeAnimation } from "react-type-animation";
import { Download } from "lucide-react";
import FullstackProfile from "@/src/components/FullstackProfile";
import ContactCard from "@/src/components/ContactCard";
import Certificates from "@/src/components/Certificates";

const page = () => {
 

  return (
    <main className="px-4 pb-16 text-cyan-50">
      <section
        id="home"
        className="mx-auto flex max-w-6xl flex-col items-center gap-8 pt-4 text-center"
      >
        <div className="relative">
          <div className="absolute inset-0 -z-10 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" />
          <img
            src="/giphy.webp"
            alt="welcome gif"
            className="h-36 w-36 rounded-full border border-cyan-500/50 bg-cyan-900/40 object-cover shadow-lg shadow-cyan-900/50"
          />
        </div>

        <div className="text-4xl font-bold leading-tight text-cyan-100 sm:text-3xl">
          <TypeAnimation
            sequence={[
              "I’m Patrick Nambajimana — Fullstack Developer",
              1400,
              "I craft resilient web apps with React & Node",
              1400,
            ]}
            speed={50}
            deletionSpeed={40}
            repeat={Infinity}
            cursor
          />
        </div>

        <p className="max-w-3xl text-lg text-slate-200/80 sm:text-xl">
          JavaScript-first engineer delivering clean UIs and scalable APIs. Comfortable across
          React, TypeScript, Node.js, PostgreSQL, and Django when Python is the right fit.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href="#projects"
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-900/50 transition hover:translate-y-[1px] hover:shadow-xl hover:shadow-cyan-900/50"
          >
            View Projects
          </a>
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 rounded-2xl border border-cyan-500/60 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50"
          >
            <Download size={16} />
            Download CV
          </a>
          <a
            href="#contact"
            className="rounded-2xl border border-cyan-500/60 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50"
          >
            Get in Touch
          </a>
        </div>

        {/* Contact methods are now handled by ContactCard below */}
      </section>

      <section id="about" className="mx-auto mt-12 max-w-6xl">
        <FullstackProfile />
      </section>

      <section id="projects" className="mx-auto max-w-6xl">
        <SkillsCard />
      </section>

      <section id="certificates" className="mx-auto mt-12 max-w-6xl">
        <Certificates />
      </section>

      <section id="contact" className="mx-auto mt-12 max-w-6xl">
        <ContactCard />
      </section>
    </main>
  );

};

export default page;
