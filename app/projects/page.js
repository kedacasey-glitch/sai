
"use client";

import { useMemo, useState } from "react";
import SectionHeading from "../../components/SectionHeading";
import projects from "../../data/projects";
import ProjectCard from "../../components/ProjectCard";

const categories = ["All", "Web Development", "Programming"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading
        eyebrow="My Work"
        title="My Projects"
        description="Here are some of the projects I have created while learning programming and web development."
      />

      <div
        className="mb-6 mt-8 flex flex-wrap gap-3"
        aria-label="Filter projects"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeCategory === category
                ? "bg-[#7f1d2d] text-white"
                : "border border-[#d9b9bd] bg-white text-[#7f1d2d] hover:bg-[#f3e4e6]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="mb-5 text-sm text-[#8b817e]" aria-live="polite">
        Showing {filteredProjects.length} project(s)
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </main>
  );
}
