"use client";

import { useActionState, useState } from "react";
import { uploadCv, type FormState } from "../actions";

export default function CvForm({ maxBytes }: { maxBytes: number }) {
  const [tooBig, setTooBig] = useState(false);
  const [state, action, pending] = useActionState<FormState, FormData>(uploadCv, {});
  const error = tooBig ? `Choose a PDF smaller than ${maxBytes / 1_000_000} MB.` : state.error;

  return (
    <form action={action} className="mt-5">
      <label htmlFor="cv" className="mb-1.5 block text-sm font-semibold">
        Replace it with a new PDF
      </label>
      <div className="flex flex-wrap gap-3">
        <input
          id="cv"
          name="cv"
          type="file"
          accept="application/pdf,.pdf"
          required
          aria-describedby="cv-status"
          onChange={(event) => setTooBig((event.target.files?.[0]?.size ?? 0) > maxBytes)}
          className="field min-w-0 flex-1 basis-64 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white/15 file:px-3 file:py-1 file:font-semibold file:text-text"
        />
        <button type="submit" disabled={pending || tooBig} className="button button-solid">
          {pending ? "Uploading…" : "Upload CV"}
        </button>
      </div>
      <p id="cv-status" role="status" className="mt-2 min-h-6 font-semibold">
        {error ? <span className="text-alert">{error}</span> : state.saved && !pending ? "Your new CV is live." : null}
      </p>
    </form>
  );
}
