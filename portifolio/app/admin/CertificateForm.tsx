"use client";

import type { Certificate } from "@/src/lib/certificates";
import { MONTHS, parseCertificate } from "@/src/lib/validation";
import { saveCertificate } from "./actions";
import { Field, FileField, SaveButton, submitWith } from "./fields";
import { useSave } from "./useSave";

function findMistake(form: FormData) {
  const parsed = parseCertificate(form);
  return parsed.ok ? undefined : parsed.errors;
}

export default function CertificateForm({ certificate }: { certificate?: Certificate }) {
  const [action, pending, sent] = useSave(
    saveCertificate,
    certificate ? "Certificate saved." : "Certificate added to your site.",
    findMistake,
  );
  const prefix = certificate ? `certificate-${certificate.id}` : "certificate-new";

  return (
    <form onSubmit={submitWith(action)} className="space-y-5">
      {certificate && <input type="hidden" name="id" value={certificate.id} />}
      <Field
        prefix={prefix}
        name="title"
        label="Certificate"
        defaultValue={certificate?.title}
        required
        maxLength={150}
        placeholder="CCNA: Introduction to Networks"
      />
      <Field
        prefix={prefix}
        name="issuer"
        label="Given by"
        defaultValue={certificate?.issuer}
        required
        maxLength={150}
        placeholder="Cisco Networking Academy"
      />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${prefix}-month`} className="mb-1.5 block text-sm font-semibold">
            Month (optional)
          </label>
          <select id={`${prefix}-month`} name="month" defaultValue={certificate?.month ?? ""} className="field min-h-12">
            <option value="">No month</option>
            {MONTHS.map((month, index) => (
              <option key={month} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>
        <Field
          prefix={prefix}
          name="year"
          label="Year"
          type="number"
          min={1980}
          max={2100}
          required
          defaultValue={certificate?.year ?? new Date().getFullYear()}
        />
      </div>
      <FileField
        id={`${prefix}-file`}
        name="file"
        label={certificate?.fileSize ? "Replace the file (optional)" : "File: PDF or picture (optional)"}
        accept="application/pdf,image/png,image/jpeg,image/webp"
      />
      {certificate?.fileSize && (
        <div className="flex flex-wrap items-center gap-x-6">
          <a href={`/certificates/${certificate.id}?v=${certificate.fileSize}`} target="_blank" className="text-link font-semibold">
            View the current file
          </a>
          <label className="flex min-h-11 items-center gap-2">
            <input type="checkbox" name="removeFile" className="size-5 accent-sun" />
            Remove it
          </label>
        </div>
      )}
      <Field
        prefix={prefix}
        name="url"
        label="Or a link to it (optional)"
        defaultValue={certificate?.url ?? ""}
        placeholder="https://…"
      />
      <SaveButton pending={pending} sent={sent} label={certificate ? "Save changes" : "Add certificate"} />
    </form>
  );
}
