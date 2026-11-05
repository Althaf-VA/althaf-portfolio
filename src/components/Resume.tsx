import { useEffect, useRef, useState } from "react";
import {
  certifications,
  education,
  recognitions,
  roles,
  skillGroups,
} from "../data/profile.ts";
import { SectionLabel } from "./SectionLabel.tsx";

export function Resume() {
  return (
    <section id="resume" className="scroll-mt-20 bg-neutral-100 px-4 py-16 md:py-24 lg:px-8">
      <div className="mx-auto flex max-w-screen-lg flex-col divide-y-2 divide-neutral-300">
        <div className="grid grid-cols-1 gap-y-4 py-8 first:pt-0 md:grid-cols-4">
          <div className="flex justify-center md:justify-start">
            <SectionLabel>Education</SectionLabel>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-xl font-bold text-neutral-900">{education.degree}</h3>
            <p className="mt-1 text-sm text-neutral-700">{education.minor}</p>
            <p className="mt-2 text-sm">
              <span className="font-medium italic">{education.school}</span>
              <span className="mx-2">•</span>
              <span>{education.dates}</span>
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              {education.university} · CGPA {education.cgpa}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-y-6 py-8 md:grid-cols-4">
          <div className="flex justify-center md:justify-start">
            <SectionLabel>Work</SectionLabel>
          </div>
          <div className="flex flex-col gap-8 md:col-span-3">
            {roles.map((role) => (
              <article key={role.company}>
                <h3 className="text-xl font-bold text-neutral-900">{role.title}</h3>
                <p className="mt-1 text-sm">
                  <span className="font-medium italic">{role.company}</span>
                  <span className="mx-2">•</span>
                  <span>{role.dates}</span>
                </p>
                {role.tech && <p className="mt-2 text-sm text-neutral-600">{role.tech}</p>}
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-y-6 py-8 md:grid-cols-4">
          <div className="flex justify-center md:justify-start">
            <SectionLabel>Skills</SectionLabel>
          </div>
          <div className="flex flex-col gap-8 md:col-span-3">
            <p className="text-sm text-neutral-600">
              Bar length shows where my day-to-day work sits.
            </p>
            {skillGroups.map((group) => (
              <div key={group.name}>
                <p className="text-center text-lg font-bold text-neutral-900">{group.name}</p>
                <ul className="mt-4 space-y-3">
                  {group.skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-y-6 py-8 last:pb-0 md:grid-cols-4">
          <div className="flex justify-center md:justify-start">
            <SectionLabel>Highlights</SectionLabel>
          </div>
          <div className="grid gap-6 md:col-span-3 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold text-neutral-900">Certifications</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-neutral-700">
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900">Recognitions</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-neutral-700">
                {recognitions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <li>
      <span className="text-sm font-medium text-neutral-800">{name}</span>
      <div ref={ref} className="mt-1 h-2.5 overflow-hidden rounded-full bg-neutral-300">
        <div
          className={`skill-fill h-full rounded-full bg-orange-500 ${visible ? "is-in" : ""}`}
          style={{ ["--level" as string]: `${level}%` }}
        />
      </div>
    </li>
  );
}
