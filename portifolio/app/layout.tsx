import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Toaster from "@/src/components/Toaster";
import { profile } from "@/src/lib/profile";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: { default: `${profile.name}, Computer Science and IT professional`, template: `%s | ${profile.name}` },
  description: profile.intro,
  openGraph: { title: `${profile.name}, Computer Science and IT professional`, description: profile.intro, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body className="min-h-screen font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
