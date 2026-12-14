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
      `mailto:sai.dev@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <p className="font-semibold text-emerald-800">
        Get in Touch
      </p>

      <h1 className="mt-2 text-4xl font-bold text-slate-900">
        Contact Me
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-slate-600">
        Have a question or want to connect? Send me a message
        using the form below.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
        >
          <div>
            <label htmlFor="name" className="block font-semibold text-slate-700">
              Your Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-semibold text-slate-700">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-semibold text-slate-700">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              placeholder="Write your message here..."
            />
          </div>

          {feedback.message && (
            <p
              role="status"
              aria-live="polite"
              className={`rounded-lg p-3 text-sm ${
                feedback.type === "error"
                  ? "bg-red-50 text-red-700"
                  : "bg-emerald-50 text-emerald-800"
              }`}
            >
              {feedback.message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-800 py-3 font-semibold text-white transition hover:bg-emerald-900"
          >
            Prepare Email
          </button>
        </form>

        <section className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Contact Information
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            You can also connect with me through these platforms.
          </p>

          <div className="mt-6 space-y-4">
            <a
              href="mailto:sai.dev@example.com"
              className="block text-emerald-800 hover:underline"
            >
              Email: sai.dev@example.com
            </a>

            <a
              href="https://github.com/kedacasey-glitch"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-emerald-800 hover:underline"
            >
              GitHub Profile
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
