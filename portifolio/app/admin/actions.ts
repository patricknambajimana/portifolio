"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminConfigured, endSession, passwordMatches, requireAdmin, startSession } from "@/src/lib/auth";
import { isPdf, MAX_CV_BYTES, saveCv } from "@/src/lib/cv";
import { deleteMessage, setMessageRead } from "@/src/lib/messages";
import { createPost, deletePost, updatePost } from "@/src/lib/posts";
import { createProject, deleteProject, updateProject } from "@/src/lib/projects";
import { withinLimit } from "@/src/lib/rate-limit";
import { parsePost, parseProject } from "@/src/lib/validation";

export type FormState = { error?: string; saved?: boolean };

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
  if (form.get("id")) {
    if (!(await updateProject(idFrom(form), parsed.value))) return { error: "This project no longer exists." };
  } else {
    await createProject(parsed.value);
  }
  siteChanged();
  return { saved: true };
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
  return { saved: true };
}

export async function removePost(form: FormData) {
  await requireAdmin();
  await deletePost(idFrom(form));
  siteChanged();
}

export async function uploadCv(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const file = form.get("cv");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a PDF file first." };
  if (file.size > MAX_CV_BYTES) return { error: `Choose a PDF smaller than ${MAX_CV_BYTES / 1_000_000} MB.` };
  const data = Buffer.from(await file.arrayBuffer());
  if (!isPdf(data)) return { error: "That file is not a PDF. Export your CV as PDF and try again." };
  await saveCv(file.name.slice(0, 200), data);
  revalidatePath("/admin", "layout");
  return { saved: true };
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
