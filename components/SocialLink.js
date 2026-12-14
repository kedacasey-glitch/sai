
export default function SocialLink({ label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-emerald-800 underline underline-offset-4 transition hover:text-emerald-950"
    >
      {label}
    </a>
  );
}
