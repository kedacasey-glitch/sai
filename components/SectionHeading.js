
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      <p className="font-semibold uppercase tracking-widest text-[#a83246]">
        {eyebrow}
      </p>

      <h1 className="mt-2 text-4xl font-extrabold text-[#7f1d2d]">
        {title}
      </h1>

      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-[#6b625f]">
          {description}
        </p>
      )}
    </div>
  );
}
