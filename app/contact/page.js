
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
    <article className="rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#7f1d2d]/10">
      <h2 className="text-xl font-bold text-[#7f1d2d]">
        {category}
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-[#ead8d9] bg-[#f3e4e6] px-4 py-2 text-sm font-semibold text-[#7f1d2d]"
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
      <p className="font-semibold uppercase tracking-widest text-[#a83246]">
        What I Can Do
      </p>

      <h1 className="mt-2 text-4xl font-extrabold text-[#7f1d2d]">
        Skills & Resume
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-[#6b625f]">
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

      <section className="mt-10 rounded-3xl border border-[#ead8d9] bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-[#7f1d2d]">
          My Resume
        </h2>

        <p className="mt-3 leading-7 text-[#6b625f]">
          You can view or download my resume to learn more about
          my background and qualifications.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href="/res.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[#7f1d2d] px-6 py-3 font-semibold text-[#7f1d2d] transition hover:bg-[#f3e4e6]"
          >
            View Resume
          </a>

          <a
            href="/res.pdf"
            download="Resume_Isaiah_Joice_V_Balanza.pdf"
            className="rounded-xl bg-[#7f1d2d] px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#a83246]"
          >
            Download Resume
          </a>
        </div>
      </section>
    </main>
  );
}

