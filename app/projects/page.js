
const projects = [
  {
    title: "MaroonBeat Music Website",
    description:
      "A multi-page music discovery website with artist and album browsing, playlists, and an interactive player.",
    technologies: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        label: "Open Website",
        href: "/projects/maroonbeat/index.html",
      },
      {
        label: "Download Source",
        href: "/downloads/maroonbeat-source.zip",
        download: "MaroonBeat-source.zip",
      },
    ],
  },
  {
    title: "Number Guesser",
    description:
      "A Java desktop game with three difficulty levels, limited attempts, and higher-or-lower hints.",
    technologies: ["Java"],
    links: [
      {
        label: "Download Java Project",
        href: "/downloads/number-guesser-java.zip",
        download: "Number-Guesser-Java.zip",
      },
    ],
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A personal portfolio showcasing my background, technical skills, and development projects.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    links: [
      {
        label: "View Portfolio",
        href: "/",
      },
    ],
  },
];

function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <h2 className="text-xl font-bold text-slate-900">
        {project.title}
      </h2>

      <p className="mt-3 flex-1 leading-7 text-slate-600">
        {project.description}
      </p>

      <div className="mt-5">
        <h3 className="text-sm font-semibold text-slate-700">
          Technologies Used
        </h3>

        <div className="mt-2 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            download={link.download || undefined}
            className="font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
          >
            {link.label} →
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <p className="font-semibold text-emerald-800">
          My Work
        </p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900">
          My Projects
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          Here are some of the projects I have created while
          learning programming and web development.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </main>
  );
}
