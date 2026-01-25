"use client";

const stack = [
  { name: "JavaScript / TypeScript", level: 92 },
  { name: "React", level: 90 },
  { name: "Node.js", level: 88 },
  { name: "Redux", level: 82 },
  { name: "PostgreSQL", level: 78 },
  { name: "Django", level: 70 },
];

const FullstackProfile = () => {
  return (
    <section className="mx-auto mt-10 max-w-3xl rounded-3xl border border-cyan-800 bg-cyan-950/60 p-8 shadow-lg shadow-cyan-900/30">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Fullstack Developer</p>
          <h2 className="text-2xl font-semibold text-cyan-100">JavaScript-first, Python-friendly</h2>
          <p className="text-sm text-slate-200/70">
            Balanced across front-end and back-end with a solid Django foundation for Python services.
          </p>
        </div>
        <span className="rounded-full border border-cyan-700 px-4 py-1 text-xs font-medium text-cyan-200">
          Available for projects
        </span>
      </header>

      <div className="mt-6 space-y-4">
        {stack.map(({ name, level }) => (
          <div key={name} className="space-y-2">
            <div className="flex items-center justify-between text-sm text-cyan-100">
              <span>{name}</span>
              <span className="text-cyan-300/80">{level}%</span>
            </div>
            <div className="h-2 rounded-full bg-cyan-900/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400"
                style={{ width: `${level}%` }}
                aria-label={`${name} proficiency ${level} percent`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FullstackProfile;
