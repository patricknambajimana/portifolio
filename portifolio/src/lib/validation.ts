import { PICTURE_PATH } from "./files";

export type MessageInput = { name: string; email: string; message: string };
export type MessageErrors = Partial<Record<keyof MessageInput, string>>;

export type ProjectInput = {
  name: string;
  tagline: string;
  summary: string;
  interface: string[];
  server: string[];
  data: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  imageUrl: string | null;
  featured: boolean;
  position: number;
};

export type PostInput = {
  kind: "build" | "request";
  title: string;
  topic: string;
  body: string;
  url: string | null;
};

export type CertificateInput = {
  title: string;
  issuer: string;
  year: number;
  month: number | null;
  url: string | null;
};

type Result<T, E> = { ok: true; value: T } | { ok: false; errors: E };

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const isEmail = (value: string) => value.length <= 254 && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value);

export function parseSignUp(form: FormData): Result<{ name: string; email: string; password: string }, string> {
  const name = text(form.get("name")).replace(/\s+/g, " ");
  const email = text(form.get("email"));
  const password = String(form.get("password") ?? "");
  if (!name || name.length > 100) return { ok: false, errors: "Enter a name of up to 100 characters." };
  if (!isEmail(email)) return { ok: false, errors: "Enter an email address like name@example.com." };
  if (password.length < 8 || password.length > 128) return { ok: false, errors: "Use a password of 8 to 128 characters." };
  return { ok: true, value: { name, email, password } };
}

export function parseMessage(input: unknown): Result<MessageInput, MessageErrors> {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  // Names end up in an email subject, so keep them on one line.
  const name = text(source.name).replace(/\s+/g, " ");
  const email = text(source.email);
  const message = text(source.message);
  const errors: MessageErrors = {};

  if (!name) errors.name = "Enter your name.";
  else if (name.length > 100) errors.name = "Use 100 characters or fewer.";

  if (!isEmail(email))
    errors.email = "Enter an email address like name@example.com.";

  if (message.length < 10) errors.message = "Write at least 10 characters.";
  else if (message.length > 5000) errors.message = "Use 5,000 characters or fewer.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name, email, message } };
}

function isWebUrl(value: string | null) {
  if (!value) return true;
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function parsePost(form: FormData): Result<PostInput, string> {
  const kind = text(form.get("kind"));
  const value = {
    title: text(form.get("title")),
    topic: text(form.get("topic")),
    body: text(form.get("body")),
    url: text(form.get("url")) || null,
  };
  if (kind !== "build" && kind !== "request") return { ok: false, errors: "Choose what kind of post this is." };
  if (!value.title || value.title.length > 120) return { ok: false, errors: "Enter a title of up to 120 characters." };
  if (value.topic.length > 40) return { ok: false, errors: "Use 40 characters or fewer for the topic." };
  if (!value.body || value.body.length > 2000) return { ok: false, errors: "Enter a text of up to 2,000 characters." };
  if (!isWebUrl(value.url)) return { ok: false, errors: "The link must start with https:// or http://." };
  return { ok: true, value: { kind, ...value } };
}

export function parseProject(form: FormData): Result<ProjectInput, string> {
  const list = (key: string) =>
    text(form.get(key)).split(",").map((item) => item.trim()).filter(Boolean);
  const url = (key: string) => text(form.get(key)) || null;

  const value: ProjectInput = {
    name: text(form.get("name")),
    tagline: text(form.get("tagline")),
    summary: text(form.get("summary")),
    interface: list("interface"),
    server: list("server"),
    data: list("data"),
    repoUrl: url("repoUrl"),
    liveUrl: url("liveUrl"),
    imageUrl: url("imageUrl"),
    featured: form.get("featured") === "on",
    position: Number(text(form.get("position")) || 0),
  };

  if (!value.name || value.name.length > 100) return { ok: false, errors: "Enter a name of up to 100 characters." };
  if (value.tagline.length > 100) return { ok: false, errors: "Use 100 characters or fewer for the type." };
  if (!value.summary || value.summary.length > 500)
    return { ok: false, errors: "Enter a summary of up to 500 characters." };
  if (!isWebUrl(value.repoUrl) || !isWebUrl(value.liveUrl))
    return { ok: false, errors: "Links must start with https:// or http://." };
  const ownPicture = ["/images/", PICTURE_PATH].some((path) => value.imageUrl?.startsWith(path));
  if (!ownPicture && !isWebUrl(value.imageUrl))
    return { ok: false, errors: "To use a picture from your computer, choose it under “Upload a picture”." };
  if (!Number.isInteger(value.position) || Math.abs(value.position) > 10000)
    return { ok: false, errors: "Order must be a whole number." };
  return { ok: true, value };
}

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const certificateDate = ({ year, month }: { year: number; month: number | null }) =>
  month ? `${MONTHS[month - 1]} ${year}` : String(year);

export function parseCertificate(form: FormData): Result<CertificateInput, string> {
  const value: CertificateInput = {
    title: text(form.get("title")),
    issuer: text(form.get("issuer")),
    year: Number(text(form.get("year"))),
    month: Number(text(form.get("month"))) || null,
    url: text(form.get("url")) || null,
  };
  if (!value.title || value.title.length > 150) return { ok: false, errors: "Enter a certificate name of up to 150 characters." };
  if (!value.issuer || value.issuer.length > 150) return { ok: false, errors: "Enter who gave it, in up to 150 characters." };
  if (!Number.isInteger(value.year) || value.year < 1980 || value.year > 2100)
    return { ok: false, errors: "Enter the year with four digits." };
  if (value.month && !MONTHS[value.month - 1]) return { ok: false, errors: "Choose a month from the list." };
  if (!value.url?.startsWith("/certificates/") && !isWebUrl(value.url))
    return { ok: false, errors: "The link must start with https:// or http://." };
  return { ok: true, value };
}
