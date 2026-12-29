import { readFile } from "node:fs/promises";
import path from "node:path";
import { getCvFile } from "@/src/lib/cv";
import { hasDatabase } from "@/src/lib/db";
import { profile } from "@/src/lib/profile";

async function loadCv() {
  if (hasDatabase()) {
    try {
      const uploaded = await getCvFile();
      if (uploaded) return uploaded;
    } catch (error) {
      console.error("Could not load the uploaded CV, sending the default one", error);
    }
  }
  const data = await readFile(path.join(process.cwd(), "db", "default-cv.pdf"));
  return { size: data.length, body: new Uint8Array(data) };
}

/** Downloads the CV, or shows it in the browser with ?view. */
export async function GET(request: Request) {
  const { size, body } = await loadCv();
  const mode = new URL(request.url).searchParams.has("view") ? "inline" : "attachment";
  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(size),
      "Content-Disposition": `${mode}; filename="${profile.name.replace(/\s+/g, "_")}_CV.pdf"`,
      "Cache-Control": "no-cache",
    },
  });
}
