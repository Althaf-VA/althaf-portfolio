import { profile } from "../data/profile.ts";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-neutral-800 px-4 py-16 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-screen-lg grid-cols-1 items-center gap-y-8 md:grid-cols-4">
        <div className="flex justify-center md:justify-start">
          <img
            src="/portrait.jpg"
            alt={profile.name}
            className="h-56 w-44 rounded-xl object-cover object-[72%_18%] shadow-lg md:h-64 md:w-52"
          />
        </div>
        <div className="md:col-span-3">
          <h2 className="text-3xl font-bold text-white">About me</h2>
          <p className="mt-4 text-base leading-7 text-neutral-300">{profile.summary}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {profile.focus.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-white/10 bg-neutral-900/50 px-4 py-3 text-sm text-neutral-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
