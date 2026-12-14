
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      <p className="font-semibold text-emerald-800">
        {eyebrow}
      </p>

      <h1 className="mt-2 text-4xl font-bold text-slate-900">
        {title}
      </h1>

      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}
