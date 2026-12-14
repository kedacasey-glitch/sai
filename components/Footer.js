
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
      <p>
        © {new Date().getFullYear()} Isaiah Joice V. Balanza.
        {" "}All rights reserved.
      </p>
      <p className="mt-1">
        Built with Next.js and Tailwind CSS.
      </p>
    </footer>
  );
}
