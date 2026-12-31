import { requireAdmin } from "@/src/lib/auth";
import { listProjects } from "@/src/lib/projects";
import { removeProject } from "../../actions";
import ProjectForm from "../../ProjectForm";
import EditItem from "../EditItem";

export default async function ProjectsPage() {
  await requireAdmin();
  const projects = await listProjects();
  const nextPosition = Math.max(0, ...projects.map((project) => project.position)) + 1;

  return (
    <>
      <h1 className="display text-4xl">Projects</h1>
      <p className="mt-2 text-muted">Projects with a picture are shown largest on your site.</p>
      <div className="mt-8 grid items-start gap-6 xl:grid-cols-2">
        <section className="glass p-6">
          <h2 className="display mb-5 text-xl">Add a project</h2>
          <ProjectForm key={Math.max(0, ...projects.map((project) => project.id))} nextPosition={nextPosition} />
        </section>
        <section className="glass px-6 pb-2 pt-6">
          <h2 className="display text-xl">On your site</h2>
          <ul className="mt-2 divide-y divide-line">
            {projects.map((project) => (
              <EditItem key={project.id} id={project.id} title={project.name} note={project.tagline} remove={removeProject}>
                {/* A new picture resets the form, so its old link is not saved again. */}
                <ProjectForm key={project.imageUrl} project={project} />
              </EditItem>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
