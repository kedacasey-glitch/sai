
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section
        id="home"
        className="flex min-h-[75vh] flex-col items-center justify-center gap-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 shadow-sm md:flex-row md:px-12"
      >
        <Image
          src="/profile.jpg"
          alt="Isaiah Joice V. Balanza profile picture"
          width={256}
          height={256}
          priority
          className="h-48 w-48 rounded-2xl border-4 border-emerald-50 object-cover shadow-sm sm:h-56 sm:w-56"
        />

        <div className="max-w-2xl text-center md:text-left">
          <p className="font-semibold text-emerald-800">
            Hello! Welcome to my portfolio.
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Isaiah Joice V. Balanza
          </h1>

          <h2 className="mt-4 text-lg font-medium text-emerald-800 sm:text-xl">
            Information Technology Student & Beginner Web Developer
          </h2>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Building clean, simple web projects while learning modern
            front-end development. I enjoy turning ideas into working
            websites and improving my skills one project at a time.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              href="/projects"
              className="rounded-lg bg-emerald-800 px-6 py-3 font-semibold text-white transition hover:bg-emerald-900"
            >
              Explore My Projects
            </Link>

            <a
              href="/resume.pdf"
              download="Resume_Isaiah_Joice_V_Balanza.pdf"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-emerald-50"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-3">
        {[
          {
            title: "Learn",
            description: "Continuously developing my programming skills.",
          },
          {
            title: "Build",
            description: "Creating practical projects through coding.",
          },
          {
            title: "Improve",
            description: "Learning from every challenge and experience.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-emerald-900">
              {item.title}
            </h3>
            <p className="mt-2 leading-7 text-slate-600">
              {item.description}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
