
const skillGroups = [
  {
    category: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    category: "Styling",
    skills: ["Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Programming",
    skills: ["Java"],
  },
];

function SkillCard({ category, skills }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">
        {category}
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-900"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <p className="font-semibold text-emerald-800">
        What I Can Do
      </p>

      <h1 className="mt-2 text-4xl font-bold text-slate-900">
        Skills & Resume
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-slate-600">
        These are the technologies and programming skills I have
        been learning and practicing through my projects.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <SkillCard
            key={group.category}
            category={group.category}
            skills={group.skills}
          />
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          My Resume
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          You can view or download my resume to learn more about
          my background and qualifications.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-emerald-800 px-6 py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
          >
            View Resume
          </a>

          <a
            href="/resume.pdf"
            download="Resume_Isaiah_Joice_V_Balanza.pdf"
            className="rounded-lg bg-emerald-800 px-6 py-3 font-semibold text-white transition hover:bg-emerald-900"
          >
            Download Resume
          </a>
        </div>
      </section>
    </main>
  );
}
