"use client";
import React from "react";
import SkillsCard from "@/src/components/SkillsCard";
import { TypeAnimation } from "react-type-animation";
import { Download } from "lucide-react";
import FullstackProfile from "@/src/components/FullstackProfile";
import ContactCard from "@/src/components/ContactCard";
import Certificates from "@/src/components/Certificates";

const Home = () => {
 

  return (
    <main className="min-h-screen px-4 py-6 text-cyan-50 sm:px-6 sm:py-8">
      <section
        id="home"
        className="mx-auto flex max-w-6xl flex-col items-center gap-6 pt-2 text-center sm:gap-8 sm:pt-4"
      >
        <div className="relative">
          <div className="absolute inset-0 -z-10 h-40 w-40 rounded-full bg-cyan-500/20 blur-2xl sm:h-48 sm:w-48 sm:blur-3xl" />
          <img
            src="/IMG_0183 (1).JPEG"
            alt="welcome gif"
            className="h-28 w-28 rounded-full border border-cyan-500/50 bg-cyan-900/40 object-cover shadow-lg shadow-cyan-900/50 sm:h-36 sm:w-36"
          />
        </div>

        <div className="text-2xl font-bold leading-tight text-cyan-100 sm:text-3xl lg:text-4xl">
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

        <p className="max-w-3xl text-sm text-slate-200/80 sm:text-base lg:text-lg">
          JavaScript-first engineer delivering clean UIs and scalable APIs. Comfortable across
          React, TypeScript, Node.js, PostgreSQL, and Django when Python is the right fit.
        </p>

        <div className="flex w-full flex-col gap-2 sm:gap-3 md:w-auto md:flex-row md:gap-4">
          <a
            href="#projects"
            className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-900/50 transition hover:translate-y-[1px] hover:shadow-xl hover:shadow-cyan-900/50 sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
          >
            View Projects
          </a>
          <a
            href="/Patrick Nambajimana – Curriculum Vitae.pdf"
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-500/60 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50 sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
          >
            <Download size={14} className="sm:size-4" />
            Download CV
          </a>
          <a
            href="#contact"
            className="w-full rounded-2xl border border-cyan-500/60 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50 sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
          >
            Get in Touch
          </a>
        </div>

        {/* Contact methods are now handled by ContactCard below */}
      </section>

      <section id="about" className="mx-auto mt-8 max-w-6xl px-4 sm:mt-12 sm:px-0">
        <FullstackProfile />
      </section>

      <section id="projects" className="mx-auto mt-8 max-w-6xl px-4 sm:mt-12 sm:px-0">
        <SkillsCard />
      </section>

      <section id="certificates" className="mx-auto mt-8 max-w-6xl px-4 sm:mt-12 sm:px-0">
        <Certificates />
      </section>

      <section id="contact" className="mx-auto mt-8 max-w-6xl px-4 sm:mt-12 sm:px-0">
        <ContactCard />
      </section>
    </main>
  );

};

export default Home;
