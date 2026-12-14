
import InfoCard from "../../components/InfoCard";
import SectionHeading from "../../components/SectionHeading";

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
      <section className="rounded-3xl border border-[#ead8d9] bg-white px-6 py-10 shadow-lg shadow-[#7f1d2d]/5 sm:px-10">
        <SectionHeading
          eyebrow="Get to know me"
          title="About Me"
        />

        <p className="mt-6 max-w-4xl text-lg leading-8 text-[#6b625f]">
          Hi, I'm Isaiah Joice V. Balanza, an Information Technology
          student interested in web development and programming.
          I enjoy learning how websites and applications work and
          creating projects that help me improve my technical skills.
        </p>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <InfoCard
          title="Education"
          description="Currently pursuing studies in Information Technology, developing knowledge in programming, web development, and computer systems."
        />

        <InfoCard
          title="Career Goals"
          description="My goal is to become a skilled developer, gain practical experience, and build useful, user-friendly digital solutions while continuously learning new technologies."
        />
      </section>

      <section className="mt-8 rounded-3xl border border-[#ead8d9] bg-white p-7 shadow-sm">
        <h2 className="text-2xl font-bold text-[#7f1d2d]">
          Technical Skills
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#d9b9bd] bg-[#f3e4e6] px-4 py-2 text-sm font-semibold text-[#7f1d2d]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
