
export default function InfoCard({ title, description }) {
  return (
    <article className="rounded-2xl border border-[#ead8d9] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#7f1d2d]/10">
      <h2 className="text-2xl font-bold text-[#7f1d2d]">
        {title}
      </h2>

      <p className="mt-4 leading-7 text-[#6b625f]">
        {description}
      </p>
    </article>
  );
}
