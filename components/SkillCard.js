export default function SkillCard({ category, skills }) {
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
