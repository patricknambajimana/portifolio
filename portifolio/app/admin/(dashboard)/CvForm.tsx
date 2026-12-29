"use client";

import { uploadCv } from "../actions";
import { FileField, SaveButton } from "../fields";
import { useSave } from "../useSave";

export default function CvForm() {
  const [action, pending, sent] = useSave(uploadCv, "Your new CV is live.");
  return (
    <form action={action} className="mt-5 flex flex-wrap items-end gap-3">
      <div className="min-w-0 flex-1 basis-64">
        <FileField id="cv" name="cv" label="Replace it with a new PDF" accept="application/pdf" required />
      </div>
      <SaveButton pending={pending} label="Upload CV" sent={sent} />
    </form>
  );
}
