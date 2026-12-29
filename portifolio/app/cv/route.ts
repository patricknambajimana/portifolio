import { readFile } from "node:fs/promises";
import path from "node:path";
import { getCvData } from "@/src/lib/cv";
import { hasDatabase } from "@/src/lib/db";
import { profile } from "@/src/lib/profile";

async function loadCv(): Promise<Uint8Array> {
  if (hasDatabase()) {
    try {
      const uploaded = await getCvData();
      if (uploaded) return uploaded;
    } catch (error) {
      console.error("Could not load the uploaded CV, sending the default one", error);
    }
  }
  return readFile(path.join(process.cwd(), "db", "default-cv.pdf"));
}

/** Downloads the CV, or shows it in the browser with ?view. */
export async function GET(request: Request) {
  const data = await loadCv();
  const mode = new URL(request.url).searchParams.has("view") ? "inline" : "attachment";
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${mode}; filename="${profile.name.replace(/\s+/g, "_")}_CV.pdf"`,
      "Cache-Control": "no-cache",
    },
  });
}
