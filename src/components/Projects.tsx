import { projects } from "../data/profile.ts";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-neutral-900 px-4 py-16 md:py-24 lg:px-8">
      <div className="mx-auto max-w-screen-lg">
        <h2 className="text-3xl font-bold text-white">Selected work</h2>
        <p className="mt-3 max-w-2xl text-neutral-300">
          Product work from G10X, plus academic projects from my computer science degree.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.title}
              className="rounded-2xl border border-white/10 bg-neutral-800/80 p-6 shadow-lg transition-transform hover:-translate-y-1"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                {project.context}
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-300">{project.summary}</p>
              {project.tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-medium text-neutral-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
