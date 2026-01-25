"use client";

import { FileText, Download, ExternalLink } from "lucide-react";

type Certificate = {
  issuer: string;
  title: string;
  date: string;
  description: string;
  pdfUrl: string;
};

const certificates: Certificate[] = [
  {
    issuer: "Solvit Africa",
    title: "React.js Training",
    date: "2025",
    description: "Comprehensive training in React.js fundamentals, hooks, state management, and modern web development practices.",
    pdfUrl: "/certificates/IMG_0122.JPEG",
  },
  {
    issuer: "CISCO ACADEMY",
    title: "Cybersecurity Analyst",
    date: "2025",
    description: "In-depth training in cybersecurity principles, threat analysis, vulnerability assessment, and security best practices.",
    pdfUrl: "/certificates/I2CSUpdate20251116-31-6djtc9.pdf",
  },
  {
    issuer: "CISCO ACADEMY",
    title: "Networking Basics / CCNA 1",
    date: "2025",
    description: "Foundation course covering networking fundamentals, TCP/IP protocols, routing, switching, and network device configuration.",
    pdfUrl: "/certificates/Networking_Basics_certificate_nambajimana_223005073-stud-ur-ac-rw_2031b0df-00a0-454b-bed6-fd362afbba62.pdf",
  },
];

const CertificateCard = ({ certificate }: { certificate: Certificate }) => {
  const handleViewPdf = () => {
    window.open(certificate.pdfUrl, "_blank");
  };

  return (
    <article className="group rounded-2xl border border-cyan-800 bg-cyan-950/60 p-6 shadow-lg shadow-cyan-900/30 transition hover:-translate-y-1 hover:border-cyan-500">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-lg border border-cyan-700 bg-cyan-900 p-3 text-cyan-200 group-hover:border-cyan-500">
            <FileText size={20} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400/70">{certificate.issuer}</p>
            <h3 className="text-lg font-semibold text-cyan-100">{certificate.title}</h3>
            <p className="text-sm text-slate-200/70">{certificate.date}</p>
          </div>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-200/80">{certificate.description}</p>

      <button
        type="button"
        onClick={handleViewPdf}
        aria-label={`View ${certificate.title} PDF`}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-700/60 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-300 hover:text-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <ExternalLink size={16} />
        View Certificate
      </button>
    </article>
  );
};

export default function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-5xl">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Credentials</p>
        <h2 className="text-3xl font-bold text-cyan-100">Certifications & Training</h2>
        <p className="mt-2 text-sm text-slate-200/70">
          Industry-recognized certifications in web development, cybersecurity, and networking.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => (
          <CertificateCard key={cert.title} certificate={cert} />
        ))}
      </div>
    </section>
  );
}
