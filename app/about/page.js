
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Java",
];

export default function About() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10">
        <p className="font-semibold text-emerald-800">Get to know me</p>

        <h1 className="mt-2 text-4xl font-bold text-slate-900">
          About Me
        </h1>

        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-600">
          Hi, I'm Isaiah Joice V. Balanza, an Information Technology
          student interested in web development and programming.
          I enjoy learning how websites and applications work and
          creating projects that help me improve my technical skills.
        </p>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Education
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Currently pursuing studies in Information Technology,
            developing knowledge in programming, web development,
            and computer systems.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Career Goals
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            My goal is to become a skilled developer, gain practical
            experience, and build useful, user-friendly digital
            solutions while continuously learning new technologies.
          </p>
        </article>
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          Technical Skills
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-900"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
