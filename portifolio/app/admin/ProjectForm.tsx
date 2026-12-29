"use client";

import type { Project } from "@/src/lib/projects";
import { saveProject } from "./actions";
import { Field, SaveButton, submitWith } from "./fields";
import { useSave } from "./useSave";

export default function ProjectForm({ project, nextPosition = 1 }: { project?: Project; nextPosition?: number }) {
  const [action, pending] = useSave(saveProject, project ? "Project saved." : "Project added to your site.");
  const prefix = project ? `project-${project.id}` : "project-new";

  return (
    <form onSubmit={submitWith(action)} className="space-y-5">
      {project && <input type="hidden" name="id" value={project.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field prefix={prefix} name="name" label="Name" defaultValue={project?.name} required maxLength={100} />
        <Field
          prefix={prefix}
          name="tagline"
          label="What it is"
          defaultValue={project?.tagline}
          maxLength={100}
          placeholder="Event booking platform"
        />
      </div>
      <Field prefix={prefix} name="summary" label="Summary" rows={3} defaultValue={project?.summary} required maxLength={500} />
      <p className="text-sm text-muted">Separate technologies with commas.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field prefix={prefix} name="interface" label="Interface" defaultValue={project?.interface.join(", ")} />
        <Field prefix={prefix} name="server" label="Server" defaultValue={project?.server.join(", ")} />
        <Field prefix={prefix} name="data" label="Data" defaultValue={project?.data.join(", ")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field prefix={prefix} name="liveUrl" label="App link" type="url" defaultValue={project?.liveUrl ?? ""} />
        <Field prefix={prefix} name="repoUrl" label="Code link" type="url" defaultValue={project?.repoUrl ?? ""} />
      </div>
      <Field
        prefix={prefix}
        name="imageUrl"
        label="Picture link"
        defaultValue={project?.imageUrl ?? ""}
        placeholder="https://… or /images/projects/name.webp"
      />
      <div className="flex flex-wrap items-end gap-6">
        <div className="w-24">
          <Field
            prefix={prefix}
            name="position"
            label="Order"
            type="number"
            defaultValue={project?.position ?? nextPosition}
          />
        </div>
        <label className="flex min-h-11 items-center gap-2 font-semibold">
          <input type="checkbox" name="featured" defaultChecked={project?.featured ?? true} className="size-5 accent-sun" />
          Show in the main list
        </label>
      </div>
      <SaveButton pending={pending} label={project ? "Save changes" : "Add project"} />
    </form>
  );
}
