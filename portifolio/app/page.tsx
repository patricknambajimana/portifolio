import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Briefcase, Download, FolderKanban, Mail, UserRound } from "lucide-react";
import { CookieBanner, CookieChoicesButton } from "@/src/components/CookieBanner";
import ContactForm from "@/src/components/ContactForm";
import ExternalLink from "@/src/components/ExternalLink";
import Imigongo from "@/src/components/Imigongo";
import PostList from "@/src/components/PostList";
import ProjectList from "@/src/components/ProjectList";
import portrait from "@/public/images/patrick.webp";
import { VisitCounter } from "@/src/components/VisitCounter";
import { education, internship, profile, skills } from "@/src/lib/profile";
import { certificateLink, getPublicCertificates } from "@/src/lib/certificates";
import { certificateDate } from "@/src/lib/validation";
import { getPublicPosts } from "@/src/lib/posts";
import { getPublicProjects } from "@/src/lib/projects";

// Admin edits refresh the page at once; this is only a safety net.
export const revalidate = 300;

const nav = [
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Contact", href: "#contact", icon: Mail },
];

const contacts = [
  ["Email", profile.email, `mailto:${profile.email}`],
  ["WhatsApp", profile.phone, profile.whatsapp],
  ["GitHub", "patricknambajimana", profile.github],
  ["LinkedIn", "patricknambajimana", profile.linkedin],
];

const external = (href: string) =>
  href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Warns visitors on mobile data before they open a large file. */
const viewText = (size: number | null) =>
  size && size > 1_000_000 ? `View certificate (${Math.round(size / 1_000_000)} MB)` : "View certificate";

export default async function Home() {
  const [projects, posts, certificates] = await Promise.all([
    getPublicProjects(),
    getPublicPosts(),
    getPublicCertificates(),
  ]);

  return (
    <>
      <VisitCounter />
      <a href="#main" className="button button-solid sr-only z-20 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header className="sticky top-3 z-10 mx-auto hidden max-w-[76rem] px-3 sm:block">
        <div className="glass frosted flex items-center justify-between gap-8 px-5 py-1.5">
          <a href="#main" className="display py-2 text-lg">
            {profile.name}
          </a>
          <nav aria-label="Main">
            <ul className="flex gap-7">
              {nav.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="block py-2.5 text-[0.9375rem] font-medium hover:text-sun">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* On phones the menu is a bar at the bottom, within reach of the thumb. */}
      <nav
        aria-label="Main"
        className="tab-bar glass frosted fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-10 p-1.5 sm:hidden"
      >
        <ul className="grid grid-cols-4">
          {nav.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl text-xs font-semibold active:bg-white/15"
              >
                <Icon size={20} aria-hidden="true" className="text-sun" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main">
        <section className="wrap grid items-center gap-x-8 gap-y-2 pb-8 pt-12 md:grid-cols-[1.1fr_1fr] md:pb-12 md:pt-10">
          <div className="max-md:order-2">
            <h1 className="display text-[clamp(2.25rem,5.4vw,4.25rem)]">{profile.name}</h1>
            <p className="mt-5 text-lg font-semibold text-sun">{profile.role}</p>
            <p className="mt-3 max-w-[42ch] text-lg leading-relaxed md:text-xl md:leading-relaxed text-muted">{profile.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="button button-solid max-sm:grow">
                See projects
              </a>
              <a href={profile.cv} download data-track="Download CV" className="button max-sm:grow">
                <Download size={18} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
          <Portrait />
        </section>

        {posts.length > 0 && (
          <section id="updates" className="wrap py-10 md:py-20">
            <h2 className="display text-3xl md:text-5xl">Updates</h2>
            <PostList posts={posts} />
          </section>
        )}

        <section id="experience" className="wrap py-10 md:py-20">
          <h2 className="display text-3xl md:text-5xl">Experience</h2>
          <div className="glass mt-8 grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="display text-2xl">{internship.title}</h3>
              <p className="mt-3 max-w-[44ch] font-semibold">{internship.place}</p>
              <p className="mt-1 text-muted">{internship.dates}</p>
            </div>
            <ul className="space-y-7">
              {internship.work.map(({ name, text, url }) => (
                <li key={name}>
                  <h4 className="text-lg font-bold">{name}</h4>
                  <p className="mt-1 max-w-[56ch] text-muted">{text}</p>
                  {url && (
                    <p className="mt-2">
                      <ExternalLink href={url} text="Open app" about={name} />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {projects.length > 0 && (
          <section id="projects" className="wrap py-10 md:py-20">
            <h2 className="display text-3xl md:text-5xl">Projects</h2>
            <ProjectList projects={projects} />
          </section>
        )}

        <section id="about" className="wrap grid gap-10 py-10 md:py-20 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="display text-3xl md:text-5xl">About</h2>
            <h3 className="mt-8 text-xl font-bold">{education.title}</h3>
            <p className="mt-1">{education.place}</p>
            <p className="text-muted">{education.dates}</p>
            <p className="mt-4 max-w-[56ch] leading-relaxed text-muted">{education.coursework}</p>
            <p className="mt-8 text-lg font-semibold text-sun">{profile.availability}</p>
            <p className="mt-1 text-muted">{profile.languages}</p>
          </div>
          <dl className="glass divide-y divide-line px-6 sm:px-8">
            {skills.map(({ area, items }) => (
              <div key={area} className="grid gap-x-4 py-4 sm:grid-cols-[6.5rem_1fr]">
                <dt className="text-muted">{area}</dt>
                <dd className="font-semibold">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {certificates.length > 0 && (
          <section id="certificates" className="wrap py-10 md:py-20">
            <h2 className="display text-3xl md:text-5xl">Certificates</h2>
            <ul className="mt-8 grid gap-x-12 lg:grid-cols-2">
              {certificates.map((certificate) => {
                const link = certificateLink(certificate);
                return (
                  <li key={certificate.id} className="border-t border-line py-5">
                    <h3 className="break-words text-lg font-bold">{certificate.title}</h3>
                    <p className="text-muted">
                      {certificate.issuer}, {certificateDate(certificate)}
                    </p>
                    {link && (
                      <p className="mt-2">
                        <ExternalLink href={link} text={viewText(certificate.fileSize)} about={certificate.title} />
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section id="contact" className="wrap py-10 md:py-20">
          <div className="glass grid gap-12 p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <h2 className="display text-3xl md:text-5xl">Contact</h2>
              <p className="mt-4 max-w-[44ch] text-lg text-muted">
                Tell me about the role or the project. You can also reach me directly.
              </p>
              <dl className="mt-8 space-y-4">
                {contacts.map(([label, value, href]) => (
                  <div key={label} className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                    <dt className="text-muted">{label}</dt>
                    <dd className="min-w-0 break-words font-semibold">
                      <a href={href} {...external(href)} data-track={`Contact: ${label}`} className="text-link">
                        {value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="mt-10 bg-deep max-sm:pb-24">
        <Imigongo id="footer-pattern" className="h-10 sm:h-20" />
        <div className="wrap grid gap-x-12 grid-cols-2 gap-y-8 py-10 sm:py-14 lg:grid-cols-[1fr_auto_auto] lg:gap-x-24">
          <div className="col-span-2 lg:col-span-1">
            <p className="display text-3xl md:text-4xl">{profile.name}</p>
            <p className="mt-3 text-muted">{profile.role}</p>
            <p className="mt-1 font-semibold text-sun">{profile.availability}</p>
            <a href={profile.cv} download data-track="Download CV" className="button mt-6 max-sm:w-full">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
          <nav aria-label="Footer">
            <h2 className="font-bold">On this page</h2>
            <ul className="mt-2">
              {nav.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="inline-block py-2 text-muted hover:text-text">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-bold">Find me</h2>
            <ul className="mt-2">
              {contacts.map(([label, , href]) => (
                <li key={label}>
                  <a href={href} {...external(href)} data-track={`Contact: ${label}`} className="inline-block py-2 text-muted hover:text-text">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-line py-5 text-sm text-muted">
            {/* The owner's way to the dashboard, left unlabelled so visitors are not pointed to it. */}
            <Link href="/admin" prefetch={false} className="inline-flex min-h-11 items-center">
              © {new Date().getFullYear()} {profile.name}
            </Link>
            <Link href="/account" prefetch={false} className="inline-flex min-h-11 items-center hover:text-text">
              Account
            </Link>
            <CookieChoicesButton />
            <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-text">
              Back to top
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
      <CookieBanner />
    </>
  );
}

/** The portrait in front of a yellow sun, standing on a surface that mirrors it. */
function Portrait() {
  return (
    <div className="mx-auto w-full max-w-[17rem] sm:max-w-md md:max-w-none">
      <Scene alt="Patrick Nambajimana, facing the camera in a dark green polo shirt" />
      <div
        aria-hidden="true"
        className="relative h-14 overflow-hidden border-t border-white/50 opacity-40 [mask-image:linear-gradient(#000,transparent)] md:h-28"
      >
        <div className="absolute inset-x-0 top-0 -scale-y-100">
          <Scene alt="" />
        </div>
      </div>
    </div>
  );
}

function Scene({ alt }: { alt: string }) {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-x-[8%] top-[4%] aspect-square rounded-full bg-[linear-gradient(160deg,#ffe594,#ffce45_45%,#f0a92e)]" />
      <Image src={portrait} alt={alt} preload={alt !== ""} sizes="(min-width: 768px) 34rem, 90vw" className="relative w-full" />
    </div>
  );
}
