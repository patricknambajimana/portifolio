export const MAX_FILE_BYTES = 50_000_000;

/** Files travel in pieces of this size. Netlify and Vercel refuse requests above about 4.5 MB. */
export const PART_BYTES = 1_000_000;

/** Where uploaded project pictures are served. The upload's id follows. */
export const PICTURE_PATH = "/pictures/";

/** What a file really is, judged by its first bytes and not by its name. */
export function fileType(data: Uint8Array) {
  const start = Array.from(data.subarray(0, 12), (byte) => String.fromCharCode(byte)).join("");
  if (start.startsWith("%PDF-")) return "application/pdf";
  if (start.startsWith("\x89PNG\r\n\x1a\n")) return "image/png";
  if (start.startsWith("\xff\xd8\xff")) return "image/jpeg";
  if (start.startsWith("RIFF") && start.slice(8) === "WEBP") return "image/webp";
  return null;
}
