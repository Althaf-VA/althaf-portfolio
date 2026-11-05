import { profile } from "../data/profile.ts";
import { GitHubIcon, LinkedInIcon } from "./Icons.tsx";

export function Footer() {
  return (
    <footer className="bg-black px-4 py-8 text-neutral-400">
      <div className="mx-auto flex max-w-screen-lg flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-3">
          <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer" className="hover:text-orange-400">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="hover:text-orange-400">
            <LinkedInIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
