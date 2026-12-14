
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    number: "01",
    title: "MaroonBeat Music Website",
    category: "Web Development",
    description:
      "A music website project focused on presenting music content through a clean and engaging interface.",
    href: "/projects/maroonbeat/index.html",
  },
  {
    number: "02",
    title: "Number Guesser",
    category: "Java Programming",
    description:
      "A Java programming project that challenges users to guess a randomly generated number.",
    href: "/downloads/number-guesser-java.zip",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "A responsive portfolio website showcasing my background, skills, and development projects.",
    href: "/",
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Java",
  "React",
  "Next.js",
  "Tailwind CSS",
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      {/* HOME */}
      <section
        id="home"
        className="relative flex min-h-[75vh] scroll-mt-28 flex-col items-center justify-center gap-10 overflow-hidden rounded-3xl border border-[#ead8d9] bg-white px-6 py-12 shadow-lg shadow-[#7f1d2d]/5 md:flex-row md:px-12"
      >
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#f3e4e6] opacity-70 blur-3xl" />

        <div className="relative shrink-0">
          <div className="absolute -inset-3 rotate-6 rounded-3xl border-2 border-[#a83246]/20" />
          <Image
            src="/profile.jpg"
            alt="Isaiah Joice V. Balanza profile picture"
            width={256}
            height={256}
            priority
            className="relative h-48 w-48 rounded-2xl border-4 border-[#f3e4e6] object-cover shadow-xl sm:h-56 sm:w-56"
          />
        </div>

        <div className="relative max-w-2xl text-center md:text-left">
          <p className="inline-block rounded-full bg-[#f3e4e6] px-4 py-2 text-sm font-semibold text-[#7f1d2d]">
            Hello! Welcome to my portfolio.
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#292524] sm:text-5xl">
            Isaiah Joice V. Balanza
          </h1>

          <h2 className="mt-4 text-lg font-semibold text-[#8b2638] sm:text-xl">
            Information Technology Student & Beginner Web Developer
          </h2>

          <p className="mt-4 text-base leading-8 text-[#6b625f]">
            Building clean, simple web projects while learning modern
            front-end development. I enjoy turning ideas into working
            websites and improving my skills one project at a time.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#projects"
              className="rounded-xl bg-[#7f1d2d] px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#a83246]"
            >
              Explore My Projects →
            </a>

            <a
              href="/res.pdf"
              download="Resume_Isaiah_Joice_V_Balanza.pdf"
              className="rounded-xl border border-[#d9b9bd] bg-white px-6 py-3 font-semibold text-[#7f1d2d] transition hover:bg-[#faf0f1]"
            >
              Download Resume ↓
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-28 py-24">
        <div className="mb-10">
          <p className="font-semibold uppercase tracking-widest text-[#a83246]">
            Get to know me
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#292524] sm:text-4xl">
            About Me
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#6b625f]">
            I am an Information Technology student with an interest in
            web development and programming. I enjoy learning new
            technologies, solving problems, and creating projects that
            help me improve my skills.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-[#7f1d2d]">
              Education
            </h3>
            <p className="mt-4 font-semibold text-[#292524]">
              Bachelor of Science in Information Technology
            </p>
            <p className="mt-2 leading-7 text-[#6b625f]">
              Holy Cross College of Davao
              <br />
              Sta. Ana Ave., Davao City
              <br />
              2025–2027
            </p>
          </article>

          <article className="rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-[#7f1d2d]">
              Career Goals
            </h3>
            <p className="mt-4 leading-8 text-[#6b625f]">
              My goal is to become a skilled developer by continuously
              improving my programming knowledge, building practical
              projects, and gaining experience with modern technologies.
            </p>
          </article>
        </div>

        <div className="mt-6">
          <Link
            href="/about"
            className="font-semibold text-[#8b2638] hover:underline"
          >
            Learn more about me →
          </Link>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-28 border-t border-[#ead8d9] py-24"
      >
        <p className="font-semibold uppercase tracking-widest text-[#a83246]">
          What I have created
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-[#292524] sm:text-4xl">
          Featured Projects
        </h2>
        <p className="mt-4 max-w-2xl leading-8 text-[#6b625f]">
          Here are some of the projects I have worked on while
          developing my programming and web development skills.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-[#7f1d2d]/10"
            >
              <p className="font-bold tracking-widest text-[#a83246]">
                {project.number}
              </p>
              <p className="mt-4 text-sm font-semibold text-[#a83246]">
                {project.category}
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#7f1d2d]">
                {project.title}
              </h3>
              <p className="mt-3 leading-7 text-[#6b625f]">
                {project.description}
              </p>
              <a
                href={project.href}
                className="mt-6 inline-block font-semibold text-[#8b2638] hover:underline"
              >
                View Project →
              </a>
            </article>
          ))}
        </div>

        <Link
          href="/projects"
          className="mt-8 inline-block rounded-xl bg-[#7f1d2d] px-6 py-3 font-semibold text-white transition hover:bg-[#a83246]"
        >
          View All Projects →
        </Link>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-28 border-t border-[#ead8d9] py-24"
      >
        <p className="font-semibold uppercase tracking-widest text-[#a83246]">
          My capabilities
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-[#292524] sm:text-4xl">
          Technical Skills
        </h2>
        <p className="mt-4 max-w-2xl leading-8 text-[#6b625f]">
          These are some of the programming languages and tools I have
          been learning and using in my projects.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#d9b9bd] bg-white px-5 py-3 font-semibold text-[#7f1d2d] shadow-sm transition hover:-translate-y-1 hover:bg-[#f3e4e6]"
            >
              {skill}
            </span>
          ))}
        </div>

        <Link
          href="/skills"
          className="mt-8 inline-block font-semibold text-[#8b2638] hover:underline"
        >
          Explore all my skills →
        </Link>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-28 border-t border-[#ead8d9] py-24"
      >
        <div className="rounded-3xl bg-[#7f1d2d] px-8 py-12 text-center text-white shadow-xl shadow-[#7f1d2d]/15 md:px-16">
          <p className="font-semibold uppercase tracking-widest text-[#f3cdd3]">
            Let's connect
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#f8e9eb]">
            Thank you for visiting my portfolio! If you would like to
            connect, discuss a project, or learn more about my work,
            feel free to reach out.
          </p>

          <a
            href="mailto:kedacasey@gmail.com"
            className="mt-8 inline-block rounded-xl bg-white px-7 py-3 font-bold text-[#7f1d2d] transition hover:-translate-y-1 hover:bg-[#f3e4e6]"
          >
            Email Me →
          </a>

          <p className="mt-5 text-sm text-[#f3cdd3]">
            kedacasey@gmail.com
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/contact"
            className="font-semibold text-[#8b2638] hover:underline"
          >
            Visit my full contact page →
          </Link>
        </div>
      </section>

    </main>
  );
}
