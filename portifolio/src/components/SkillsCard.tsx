"use client";



type Project = {
  name: string;
  description: string;
  skills: string[];
};

const projects: Project[] = [
  {
    name: "Aguka System",
    description:
      "A full-stack business management system for managing organizational operations.",
    skills: ["React.js", "TypeScript", "Redux", "Node.js", "PostgreSQL"],
  },
  {
    name: "RwRide",
    description:
      "A ride-hailing web application that connects passengers with drivers.",
    skills: ["React.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    name: "Dukorane-Event",
    description:
      "An event management platform for creating and managing events.",
    skills: ["Nextjs", "TypeScript", "Node.js", "MongoDB"],
  },
  {
    name: "ERPA Rest System",
    description:
      "A restaurant management system for handling menus and orders.",
    skills: ["React.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
];

const badgeColors = [
  "bg-cyan-900 text-cyan-100 border-cyan-700",
  "bg-slate-900 text-slate-100 border-slate-700",
  "bg-emerald-900 text-emerald-100 border-emerald-700",
  "bg-indigo-900 text-indigo-100 border-indigo-700",
];

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="group rounded-2xl border border-cyan-800 bg-cyan-950/60 p-6 shadow-lg shadow-cyan-900/30 transition-transform duration-200 hover:-translate-y-1 hover:border-cyan-500">
      <header className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-cyan-100">{project.name}</h3>
        <span className="text-xs uppercase tracking-[0.2em] text-cyan-400 opacity-70">
          Featured
        </span>
      </header>
      <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.skills.map((skill, index) => (
          <span
            key={skill}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${badgeColors[index % badgeColors.length]}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
};

const SkillsCard = () => {
  return (
    <section id="skills" className="mx-auto mt-6 max-w-5xl">
      <div className="flex flex-col gap-2 sm:gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70 sm:text-sm">
            Professional Experience
          </p>
          <h2 className="text-2xl font-bold text-cyan-100 sm:text-3xl">Featured Projects</h2>
          <p className="mt-2 text-xs text-slate-200/70 sm:text-sm">
            Clean, reusable cards showcasing what I built and the stack behind it.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
};

export default SkillsCard;
