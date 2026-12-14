
const skillGroups = [
  {
    category: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    category: "Styling",
    skills: ["Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Programming",
    skills: ["Java"],
  },
];

function SkillCard({ category, skills }) {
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

export default function Skills() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <p className="font-
"use client";

import { useState } from "react";
import SocialLink from "../../components/SocialLink";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFeedback({
        type: "error",
        message: "Please complete all fields.",
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    setFeedback({
      type: "success",
      message: "Your email application will open with your message prepared.",
    });

    window.location.href =
      `mailto:kedacasey@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <p className="font-semibold uppercase tracking-widest text-[#a83246]">
        Get in Touch
      </p>

      <h1 className="mt-2 text-4xl font-extrabold text-[#7f1d2d]">
        Contact Me
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-[#6b625f]">
        Have a question or want to connect? Send me a message
        using the form below.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-3xl border border-[#ead8d9] bg-white p-7 shadow-sm"
        >
          <div>
            <label htmlFor="name" className="block font-semibold text-[#7f1d2d]">
              Your Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-[#d9b9bd] px-4 py-3 text-[#292524] outline-none focus:border-[#7f1d2d] focus:ring-2 focus:ring-[#f3e4e6]"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-semibold text-[#7f1d2d]">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-[#d9b9bd] px-4 py-3 text-[#292524] outline-none focus:border-[#7f1d2d] focus:ring-2 focus:ring-[#f3e4e6]"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-semibold text-[#7f1d2d]">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-[#d9b9bd] px-4 py-3 text-[#292524] outline-none focus:border-[#7f1d2d] focus:ring-2 focus:ring-[#f3e4e6]"
              placeholder="Write your message here..."
            />
          </div>

          {feedback.message && (
            <p
              role="status"
              aria-live="polite"
              className={`rounded-xl p-3 text-sm ${
                feedback.type === "error"
                  ? "bg-red-50 text-red-700"
                  : "bg-[#f3e4e6] text-[#7f1d2d]"
              }`}
            >
              {feedback.message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#7f1d2d] py-3 font-semibold text-white transition hover:bg-[#a83246]"
          >
            Prepare Email
          </button>
        </form>

        <section className="flex flex-col justify-center rounded-3xl border border-[#ead8d9] bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-bold text-[#7f1d2d]">
            Contact Information
          </h2>

          <p className="mt-4 leading-7 text-[#6b625f]">
            You can also connect with me through these platforms.
          </p>

          <div className="mt-6 space-y-4">
            <a
              href="mailto:kedacasey@gmail.com"
              className="block font-medium text-[#7f1d2d] hover:text-[#a83246] hover:underline"
            >
              Email: kedacasey@gmail.com
            </a>

            <div className="block">
              <SocialLink
                label="GitHub Profile"
                href="https://github.com/kedacasey-glitch"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

