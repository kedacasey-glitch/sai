export default function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-[#7f1d2d]/10">
      <span className="w-fit rounded-full bg-[#f3e4e6] px-3 py-1 text-xs font-semibold text-[#7f1d2d]">
        {project.category}
      </span>

      <h2 className="mt-4 text-xl font-bold text-[#7f1d2d]">
        {project.title}
      </h2>

      <p className="mt-3 flex-1 leading-7 text-[#6b625f]">
        {project.description}
      </p>

      <div className="mt-5">
        <h3 className="text-sm font-semibold text-[#292524]">
          Technologies Used
        </h3>

        <div className="mt-2 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#ead8d9] bg-[#faf7f2] px-3 py-1 text-xs font-medium text-[#7f1d2d]"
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
            className="font-semibold text-[#8b2638] underline underline-offset-4 transition hover:text-[#a83246]"
          >
            {link.label} →
          </a>
        ))}
      </div>
    </article>
  );
}
