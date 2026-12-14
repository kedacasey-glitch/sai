
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section
        id="home"
        className="relative flex min-h-[75vh] flex-col items-center justify-center gap-10 overflow-hidden rounded-3xl border border-[#ead8d9] bg-white px-6 py-12 shadow-lg shadow-[#7f1d2d]/5 md:flex-row md:px-12"
      >
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#f3e4e6] opacity-70 blur-3xl" />

        <div className="relative shrink-0">
          <div className="absolute -inset-3 rounded-3xl border-2 border-[#a83246]/20 rotate-6" />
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
            <Link
              href="/projects"
              className="rounded-xl bg-[#7f1d2d] px-6 py-3 font-semibold text-white shadow-md shadow-[#7f1d2d]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#a83246]"
            >
              Explore My Projects →
            </Link>

            <a
              href="/res.pdf"
              download="Resume_Isaiah_Joice_V_Balanza.pdf"
              className="rounded-xl border border-[#d9b9bd] bg-white px-6 py-3 font-semibold text-[#7f1d2d] transition duration-300 hover:-translate-y-1 hover:bg-[#faf0f1]"
            >
              Download Resume ↓
            </a>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          {
            number: "01",
            title: "Learn",
            description: "Continuously developing my programming skills.",
          },
          {
            number: "02",
            title: "Build",
            description: "Creating practical projects through coding.",
          },
          {
            number: "03",
            title: "Improve",
            description: "Learning from every challenge and experience.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="group rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#a83246]/40 hover:shadow-lg hover:shadow-[#7f1d2d]/10"
          >
            <p className="text-sm font-bold tracking-widest text-[#a83246]">
              {item.number}
            </p>
            <h3 className="mt-3 text-xl font-bold text-[#7f1d2d]">
              {item.title}
            </h3>
            <p className="mt-2 leading-7 text-[#6b625f]">
              {item.description}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
