import React, { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { projects } from "./Projects";

// `match` is the label used in project stacks, where it differs from the tool name.
const tools = [
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "React" },
  { name: "Next.js" },
  { name: "Node.js" },
  { name: "Express.js", match: "Express" },
  { name: "MongoDB" },
  { name: "HTML5" },
  { name: "CSS3" },
  { name: "Tailwind CSS" },
  { name: "Redux" },
  { name: "Git" },
  { name: "REST APIs", match: "REST API" },
];

export default function About() {
  const [selected, setSelected] = useState(null);
  const selectedTool = tools.find((t) => t.name === selected);
  const key = selectedTool ? selectedTool.match || selectedTool.name : null;
  const usedIn = key ? projects.filter((p) => p.stack.includes(key)) : [];

  return (
    <div className="max-w-4xl">
      <SectionHeading
        eyebrow="A LITTLE ABOUT ME"
        title={
          <>
            Curious by nature.
            <br />
            <span className="text-j-muted">Developer by choice.</span>
          </>
        }
        description="I'm Jay, a Computer Science graduate who enjoys building clean, practical web applications and learning how things work under the hood."
      />

      <Reveal>
        <section className="mb-4 rounded-lg border border-j-line bg-j-surface p-6">
          <h2 className="mb-3 font-display text-xl font-bold">My story</h2>
          <p className="text-sm leading-7 text-j-muted">
            I completed my B.Tech in Computer Science and Engineering in 2025. During college and my internship, I worked
            on frontend interfaces, REST API integration and full-stack projects. I’m currently focused on growing as a
            developer and looking for an opportunity to contribute to a real engineering team.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mb-4 rounded-lg border border-j-line bg-j-surface p-6">
          <h2 className="mb-5 font-display text-xl font-bold">Experience</h2>
          <div className="grid gap-2 sm:grid-cols-[150px_1fr]">
            <span className="text-[10px] font-extrabold tracking-wide text-j-muted">MAY 2024 — AUG 2024</span>
            <div>
              <h3 className="text-sm font-bold">Frontend Developer Intern</h3>
              <strong className="mt-1 block text-xs">CELEBAL TECHNOLOGIES · Jaipur</strong>
              <p className="mt-2 text-xs leading-6 text-j-muted">
                Worked on MERN web applications, reusable React components, REST API integration and MongoDB-backed
                features.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mb-4 rounded-lg border border-j-line bg-j-surface p-6">
          <h2 className="mb-5 font-display text-xl font-bold">Education</h2>
          <div className="grid gap-2 sm:grid-cols-[150px_1fr]">
            <span className="text-[10px] font-extrabold tracking-wide text-j-muted">AUG 2021 — MAY 2025</span>
            <div>
              <h3 className="text-sm font-bold">B.Tech, Computer Science & Engineering</h3>
              <strong className="mt-1 block text-xs">Poornima College of Engineering</strong>
              <p className="mt-2 text-xs text-j-muted">Jaipur, Rajasthan · CGPA 8.5/10</p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="rounded-lg border border-j-line bg-j-surface p-6">
          <h2 className="mb-2 font-display text-xl font-bold">Tools I work with</h2>
          <p className="mb-4 text-xs text-j-muted">Select a tool to see which of my projects use it.</p>
          <div role="group" aria-label="Tools I work with" className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <button
                key={t.name}
                type="button"
                aria-pressed={selected === t.name}
                onClick={() => setSelected(selected === t.name ? null : t.name)}
                className={`rounded border px-3 py-2 text-xs font-semibold transition ${
                  selected === t.name
                    ? "border-j-text bg-j-active text-j-activeText"
                    : "border-j-line text-j-muted hover:bg-j-hover"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
          <div className="mt-5 min-h-[48px] text-xs leading-6" aria-live="polite">
            {selectedTool &&
              (usedIn.length > 0 ? (
                <p className="text-j-muted">
                  Used in: <span className="font-bold text-j-text">{usedIn.map((p) => p.title).join(", ")}</span>
                </p>
              ) : (
                <p className="text-j-muted">No projects tagged with {selectedTool.name} yet.</p>
              ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
