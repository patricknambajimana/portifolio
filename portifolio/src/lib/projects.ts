import "server-only";
import starterProjects from "@/db/projects.json";
import { db, hasDatabase } from "./db";
import type { ProjectInput } from "./validation";

export type Project = ProjectInput & { id: number };

const columns = `id, name, tagline, summary, interface, server, data,
  repo_url as "repoUrl", live_url as "liveUrl", image_url as "imageUrl", featured, position`;

export async function listProjects(): Promise<Project[]> {
  const { rows } = await db().query<Project>(`select ${columns} from projects order by position, id`);
  return rows;
}

/** For the public page: falls back to the starter projects so the site always renders. */
export async function getPublicProjects(): Promise<Project[]> {
  if (hasDatabase()) {
    try {
      return await listProjects();
    } catch (error) {
      console.error("Could not load projects, showing the starter list", error);
    }
  }
  return starterProjects.map((p, i) => ({ ...p, id: i + 1, position: i + 1 }));
}

const values = (p: ProjectInput) => [
  p.name, p.tagline, p.summary, p.interface, p.server, p.data, p.repoUrl, p.liveUrl, p.imageUrl, p.featured, p.position,
];

export async function createProject(p: ProjectInput) {
  await db().query(
    `insert into projects (name, tagline, summary, interface, server, data, repo_url, live_url, image_url, featured, position)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    values(p),
  );
}

export async function updateProject(id: number, p: ProjectInput) {
  const { rowCount } = await db().query(
    `update projects set name = $1, tagline = $2, summary = $3, interface = $4, server = $5, data = $6,
       repo_url = $7, live_url = $8, image_url = $9, featured = $10, position = $11 where id = $12`,
    [...values(p), id],
  );
  return rowCount === 1;
}

export async function deleteProject(id: number) {
  await db().query("delete from projects where id = $1", [id]);
}
