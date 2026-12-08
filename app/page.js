import Image from "next/image";

export default function Home() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"];

  const projects = [
    {
      title: "MaroonBeat Music Website",
      summary: "A multi-page music discovery site with artist and album browsing, playlists, and an interactive player.",
      links: [
        { label: "Open Website", href: "/projects/maroonbeat/index.html" },
        {
          label: "Download Source",
          href: "/downloads/maroonbeat-source.zip",
          download: "MaroonBeat-source.zip",
        },
      ],
    },
    {
      title: "Number Guesser",
      summary: "A Java desktop game with three difficulty levels, limited attempts, and higher-or-lower hints.",
      links: [
        {
          label: "Download Java Project",
          href: "/downloads/number-guesser-java.zip",
          download: "Number-Guesser-Java.zip",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f8f6] text-slate-800">
      {/* Simple Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" className="text-sm font-bold tracking-wide text-emerald-800">
            sai
          </a>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-slate-600">
            <a href="#home" className="transition-colors hover:text-emerald-800">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-emerald-800">
              About Me
            </a>
            <a href="#projects" className="transition-colors hover:text-emerald-800">
              Projects
            </a>
            <a href="#contacts" className="transition-colors hover:text-emerald-800">
              Contacts
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6">
        {/* HOME */}
        <section
          id="home"
          className="flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-start py-8"
        >
          <div className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-8 rounded-2xl border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 md:flex-row md:gap-10 md:py-12">
            <Image
              src="/profile.jpg"
              alt="Isaiah Joice V. Balanza profile picture"
              width={256}
              height={256}
              className="h-48 w-48 shrink-0 rounded-2xl border-4 border-emerald-50 object-cover shadow-sm sm:h-56 sm:w-56 lg:h-64 lg:w-64"
            />

            <div className="w-full flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Isaiah Joice V. Balanza
              </h1>
              <p className="mt-3 text-lg font-medium text-emerald-800 sm:text-xl">
                Information Technology Student &amp; Beginner Web Developer
              </p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Building clean, simple web projects while learning modern front-end development.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">
                <a
                  href="#projects"
                  className="rounded-lg border border-slate-300 px-6 py-3 text-base font-semibold text-slate-700 transition-colors hover:border-emerald-700 hover:bg-emerald-50"
                >
                  See Projects
                </a>
                <a
                  href="/resume.pdf"
                  download="Resume_Isaiah_Joice_V_Balanza.pdf"
                  className="rounded-lg bg-emerald-800 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-900"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="focus-title"
          className="mb-10 rounded-2xl border border-slate-200 bg-white px-6 py-7 shadow-sm sm:px-8"
        >
          <div className="mb-5">
            <h2 id="focus-title" className="text-xl font-semibold tracking-tight text-slate-900">
              Current Focus
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Learning by building and improving one project at a time.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Learn", "Growing my web development skills."],
              ["Build", "Turning ideas into practical projects."],
              ["Improve", "Practicing and getting better step by step."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-xl bg-emerald-50/70 px-4 py-4">
                <h3 className="text-base font-semibold text-emerald-900">{title}</h3>
                <p className="mt-1 text-base leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT ME */}
        <section
          id="about"
          className="min-h-[calc(100svh-4rem)] scroll-mt-16 py-8"
        >
          <div className="flex min-h-[calc(100svh-8rem)] flex-col justify-center rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 md:px-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">About Me</h2>
            <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Hi, I&apos;m Isaiah. I&apos;m a student learning how to build practical websites and
              web apps step by step. I enjoy turning simple ideas into working code.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="min-h-[calc(100svh-4rem)] scroll-mt-16 py-8"
        >
          <div className="flex min-h-[calc(100svh-8rem)] flex-col rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 md:px-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Projects</h2>

            <div className="mt-6 grid flex-1 auto-rows-fr gap-5 sm:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
                    <p className="mt-3 text-base leading-7 text-slate-600">
                      {project.summary}
                    </p>
                  </div>

                  {project.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.download ? undefined : "_blank"}
                          rel={link.download ? undefined : "noopener noreferrer"}
                          download={link.download || undefined}
                          className="text-base font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 transition-colors hover:text-emerald-950"
                        >
                          {link.label} →
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACTS */}
        <section
          id="contacts"
          className="min-h-[calc(100svh-4rem)] scroll-mt-16 py-8"
        >
          <div className="flex min-h-[calc(100svh-8rem)] flex-col rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 md:px-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Contacts</h2>
            <p className="mt-2 text-base text-slate-600">
              Send a message or reach out directly using the links below.
            </p>

            <div className="mt-6 grid flex-1 gap-6 md:grid-cols-2">
              <form
                action="mailto:sai.dev@example.com"
                method="POST"
                encType="text/plain"
                className="flex h-full flex-col justify-between space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700">Message</label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-800 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-900"
                >
                  Send Message
                </button>
              </form>

              <div className="flex h-full flex-col justify-center space-y-4 rounded-xl border border-slate-200 bg-white p-6 text-base text-slate-700 shadow-sm">
                <a
                  href="mailto:sai.dev@example.com"
                  className="transition-colors hover:text-emerald-800 hover:underline"
                >
                  Email: sai.dev@example.com
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-emerald-800 hover:underline"
                >
                  GitHub: @SaiDev
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-emerald-800 hover:underline"
                >
                  LinkedIn: @SaiDev
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Isaiah Joice V. Balanza
      </footer>
    </div>
  );
}