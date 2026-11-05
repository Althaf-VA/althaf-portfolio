import { useState, type FormEvent } from "react";
import { profile } from "../data/profile.ts";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.tsx";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-neutral-800 px-4 py-16 md:py-24 lg:px-8">
      <div className="mx-auto flex max-w-screen-lg flex-col gap-y-8">
        <div className="flex items-center gap-4">
          <MailIcon className="h-8 w-8 text-orange-400" />
          <h2 className="text-3xl font-bold text-white">Get in touch.</h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <form className="grid gap-y-4" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="Name"
              className="rounded-md bg-neutral-700 px-4 py-3 text-sm text-neutral-100 outline-none placeholder:text-neutral-400 focus:ring-1 focus:ring-orange-500"
            />
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Email"
              className="rounded-md bg-neutral-700 px-4 py-3 text-sm text-neutral-100 outline-none placeholder:text-neutral-400 focus:ring-1 focus:ring-orange-500"
            />
            <label className="sr-only" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              maxLength={1000}
              placeholder="Message"
              className="rounded-md bg-neutral-700 px-4 py-3 text-sm text-neutral-100 outline-none placeholder:text-neutral-400 focus:ring-1 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="w-max rounded-full border-2 border-orange-500 bg-neutral-950 px-5 py-2 text-sm font-medium text-white hover:bg-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              Send Message
            </button>
            {sent && (
              <p className="text-sm text-neutral-300">
                Your email app should open with this message. If it does not, write to{" "}
                <a className="text-orange-400 underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                .
              </p>
            )}
          </form>
          <div className="flex flex-col gap-5 text-neutral-200">
            <p className="leading-7 text-neutral-300">
              I am happy to talk about frontend and full stack roles, product platforms, and teams that care
              about React and TypeScript. Email is the most reliable way to reach me.
            </p>
            <a className="hover:text-orange-400" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <p>{profile.location}</p>
            <div className="flex gap-3">
              <a
                href={profile.github}
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
                className="rounded-md p-2 hover:text-orange-400"
              >
                <GitHubIcon className="h-6 w-6" />
              </a>
              <a
                href={profile.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="rounded-md p-2 hover:text-orange-400"
              >
                <LinkedInIcon className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
