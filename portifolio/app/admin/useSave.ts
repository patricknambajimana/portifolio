"use client";

import { useActionState, useState } from "react";
import { unstable_rethrow } from "next/navigation";
import { fileType, PART_BYTES } from "@/src/lib/files";
import { toast } from "@/src/lib/toast";
import { uploadPart, type FormState } from "./actions";

/** Tries again when a piece is lost, so one bad moment does not restart a long upload. */
async function sendPart(form: FormData) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await uploadPart(form);
    } catch (error) {
      unstable_rethrow(error);
      if (attempt === 6) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
    }
  }
}

/** Sends the form's files in pieces, and puts an upload id in the form in place of each file. */
async function sendFiles(form: FormData, onProgress: (percent: number) => void) {
  for (const [field, file] of [...form]) {
    if (!(file instanceof File)) continue;
    form.delete(field);
    if (file.size === 0) continue;
    onProgress(0);
    const upload = crypto.randomUUID();
    for (let start = 0; start < file.size; start += PART_BYTES) {
      const piece = new FormData();
      piece.set("upload", upload);
      piece.set("part", String(start / PART_BYTES));
      piece.set("data", file.slice(start, start + PART_BYTES));
      await sendPart(piece);
      onProgress(Math.min(100, Math.round(((start + PART_BYTES) / file.size) * 100)));
    }
    form.set(field, upload);
    form.set(`${field}Name`, file.name);
    form.set(`${field}Size`, String(file.size));
  }
}

/** Finds a wrong kind of file before it is sent. The server checks again. */
async function wrongFile(form: FormData) {
  for (const value of form.values())
    if (value instanceof File && value.size > 0 && !fileType(new Uint8Array(await value.slice(0, 12).arrayBuffer())))
      return "Choose a PDF, PNG, JPEG or WebP file.";
}

/**
 * Runs a save and reports the result as a toast. A lost connection keeps the form as it is.
 * `check` finds mistakes before any file is sent.
 */
export function useSave(
  save: (state: FormState, form: FormData) => Promise<FormState>,
  success: string,
  check?: (form: FormData) => string | undefined,
) {
  const [sent, setSent] = useState<number | null>(null);
  const [, action, pending] = useActionState(async (state: FormState, form: FormData): Promise<FormState> => {
    let result: FormState;
    try {
      const mistake = check?.(form) ?? (await wrongFile(form));
      if (mistake) result = { error: mistake };
      else {
        await sendFiles(form, setSent);
        result = await save(state, form);
      }
    } catch (error) {
      unstable_rethrow(error);
      result = { error: "Not saved. Check your connection and try again." };
    }
    setSent(null);
    if (result.error) toast.error(result.error);
    else toast.success(success);
    return result;
  }, {});
  return [action, pending, sent] as const;
}
