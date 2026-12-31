"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminConfigured, endSession, passwordMatches, requireAdmin, startSession } from "@/src/lib/auth";
import { createCertificate, deleteCertificate, updateCertificate } from "@/src/lib/certificates";
import { saveCv } from "@/src/lib/cv";
import { PICTURE_PATH } from "@/src/lib/files";
import { deleteMessage, setMessageRead } from "@/src/lib/messages";
import { createPost, deletePost, updatePost } from "@/src/lib/posts";
import { createProject, deleteProject, updateProject } from "@/src/lib/projects";
import { withinLimit } from "@/src/lib/rate-limit";
import { findUpload, savePart } from "@/src/lib/uploads";
import { parseCertificate, parsePost, parseProject } from "@/src/lib/validation";

export type FormState = { error?: string };

const idFrom = (form: FormData) => {
  const id = Number(form.get("id"));
  if (!Number.isInteger(id) || id < 1) throw new Error("Invalid id");
  return id;
};

function siteChanged() {
  revalidatePath("/");
  revalidatePath("/admin", "layout");
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  if (!adminConfigured()) return { error: "Admin sign-in is not set up on this server." };
  try {
    if (!(await withinLimit("login", await headers(), 8, 15)))
      return { error: "Too many attempts. Try again in 15 minutes." };
  } catch (error) {
    console.error("Sign-in could not reach the database", error);
    return { error: "The database is not reachable. Check the server log for the reason." };
  }
  if (!passwordMatches(String(form.get("password") ?? ""))) return { error: "That password is not right." };
  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

export async function saveProject(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parseProject(form);
  if (!parsed.ok) return { error: parsed.errors };
  const picture = await findUpload(form, "picture");
  if (picture && "error" in picture) return picture;
  if (picture && !picture.type.startsWith("image/")) return { error: "Choose a PNG, JPEG or WebP picture." };
  if (picture) parsed.value.imageUrl = PICTURE_PATH + picture.id;
  if (form.get("id")) {
    if (!(await updateProject(idFrom(form), parsed.value))) return { error: "This project no longer exists." };
  } else {
    await createProject(parsed.value);
  }
  siteChanged();
  return {};
}

export async function removeProject(form: FormData) {
  await requireAdmin();
  await deleteProject(idFrom(form));
  siteChanged();
}

export async function savePost(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parsePost(form);
  if (!parsed.ok) return { error: parsed.errors };
  if (form.get("id")) {
    if (!(await updatePost(idFrom(form), parsed.value))) return { error: "This post no longer exists." };
  } else {
    await createPost(parsed.value);
  }
  siteChanged();
  return {};
}

export async function removePost(form: FormData) {
  await requireAdmin();
  await deletePost(idFrom(form));
  siteChanged();
}

/** Receives one piece of a file, before the form it belongs to is saved. */
export async function uploadPart(form: FormData) {
  await requireAdmin();
  const data = form.get("data");
  if (!(data instanceof File)) throw new Error("Invalid piece");
  await savePart(form.get("upload"), Number(form.get("part")), new Uint8Array(await data.arrayBuffer()));
}

export async function uploadCv(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const file = await findUpload(form, "cv");
  if (!file) return { error: "Choose a PDF file first." };
  if ("error" in file) return file;
  if (file.type !== "application/pdf") return { error: "That file is not a PDF. Export your CV as PDF and try again." };
  await saveCv(file);
  revalidatePath("/admin", "layout");
  return {};
}

export async function saveCertificate(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parseCertificate(form);
  if (!parsed.ok) return { error: parsed.errors };
  const file = await findUpload(form, "file");
  if (file && "error" in file) return file;
  if (file && !file.type) return { error: "Choose a PDF, PNG, JPEG or WebP file." };
  if (form.get("id")) {
    const change = file ?? (form.get("removeFile") === "on" ? null : undefined);
    if (!(await updateCertificate(idFrom(form), parsed.value, change)))
      return { error: "This certificate no longer exists." };
  } else {
    await createCertificate(parsed.value, file);
  }
  siteChanged();
  return {};
}

export async function removeCertificate(form: FormData) {
  await requireAdmin();
  await deleteCertificate(idFrom(form));
  siteChanged();
}

export async function toggleRead(form: FormData) {
  await requireAdmin();
  await setMessageRead(idFrom(form), form.get("read") === "true");
  revalidatePath("/admin", "layout");
}

export async function removeMessage(form: FormData) {
  await requireAdmin();
  await deleteMessage(idFrom(form));
  revalidatePath("/admin", "layout");
}
