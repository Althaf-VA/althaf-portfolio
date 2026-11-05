import { profile } from "../data/profile.ts";
import { ChevronIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "./Icons.tsx";

const socials = [
  { href: profile.github, label: "GitHub", icon: GitHubIcon },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedInIcon },
];

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-svh flex-col overflow-hidden">
      <img
        src="/hero-bg.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
      <div className="rise relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-24 text-center lg:px-0">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-orange-400">
          {profile.role} · {profile.location}
        </p>
        <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-7xl">
          I&apos;m {profile.shortName}.
        </h1>
        <div className="mt-8 flex justify-center gap-x-2 text-neutral-100">
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              target="_blank"
              rel="noreferrer"
              className="rounded-md p-3 transition-colors hover:text-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <item.icon className="h-6 w-6" />
            </a>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border-2 border-orange-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-500"
          >
            Resume
            <DownloadIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border-2 border-white px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            Contact
          </a>
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll to about"
        className="relative z-10 mx-auto mb-8 grid h-12 w-12 place-items-center rounded-full bg-white text-neutral-900 shadow-lg transition-transform hover:translate-y-0.5"
      >
        <ChevronIcon className="h-6 w-6" />
      </a>
    </section>
  );
}
