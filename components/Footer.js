
export default function Footer() {
  return (
    <footer className="border-t border-[#ead8d9] bg-[#faf7f2] py-8 text-center text-sm text-[#6b625f]">
      <p className="font-medium text-[#7f1d2d]">
        © {new Date().getFullYear()} Isaiah Joice V. Balanza.
        {" "}All rights reserved.
      </p>

      <p className="mt-2">
        Built with Next.js and Tailwind CSS.
      </p>
    </footer>
  );
}

