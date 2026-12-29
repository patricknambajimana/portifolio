import Image from "next/image";
import type { Project } from "@/src/lib/projects";
import ExternalLink from "./ExternalLink";

export default function ProjectList({ projects }: { projects: Project[] }) {
  const main = projects.filter((project) => project.featured);
  const pictured = main.filter((project) => project.imageUrl);
  const plain = main.filter((project) => !project.imageUrl);
  const more = projects.filter((project) => !project.featured);

  return (
    <div className="mt-8 space-y-6">
      {pictured.length > 0 && (
        <ul className="grid gap-6 lg:grid-cols-2">
          {pictured.map((project) => (
            <li key={project.id} className="glass flex min-w-0 flex-col p-3">
              {/* The link may point to any site, so the image is served as it is. */}
              <Image
                src={project.imageUrl!}
                alt={`Screenshot of ${project.name}`}
                width={1280}
                height={800}
                unoptimized
                className="aspect-[8/5] w-full rounded-2xl bg-deep object-cover object-top"
              />
              <div className="grow px-4 pb-5 pt-6">
                <h3 className="display text-2xl">{project.name}</h3>
                <Details project={project} />
              </div>
            </li>
          ))}
        </ul>
      )}
      {plain.length > 0 && (
        <ul className="glass divide-y divide-line px-6 sm:px-8">
          {plain.map((project) => (
            <li key={project.id} className="grid gap-x-10 py-7 lg:grid-cols-[18rem_1fr]">
              <h3 className="display text-2xl">{project.name}</h3>
              <Details project={project} />
            </li>
          ))}
        </ul>
      )}
      {more.length > 0 && (
        <div className="pt-8">
          <h3 className="display text-2xl">{main.length > 0 ? "More projects" : "All projects"}</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {more.map((project) => (
              <li key={project.id} className="min-w-0 border-t border-line pt-5">
                <h4 className="text-lg font-bold">{project.name}</h4>
                <Details project={project} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Details({ project }: { project: Project }) {
  const stack = [...project.interface, ...project.server, ...project.data];
  return (
    <div className="min-w-0">
      {project.tagline && <p className="mt-1 font-semibold lg:mt-0.5">{project.tagline}</p>}
      <p className="mt-2 max-w-[62ch] text-muted">{project.summary}</p>
      {stack.length > 0 && <p className="mt-3 text-sm font-semibold">{stack.join(", ")}</p>}
      {(project.repoUrl || project.liveUrl) && (
        <p className="mt-4 flex flex-wrap gap-6">
          {project.liveUrl && <ExternalLink href={project.liveUrl} text="Open app" about={project.name} />}
          {project.repoUrl && <ExternalLink href={project.repoUrl} text="View code" about={project.name} />}
        </p>
      )}
    </div>
  );
}
