import React, { useCallback, useState } from "react";
import { ArrowUpRight, Code2, Download, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import TypingText from "../components/TypingText";
import Reveal from "../components/Reveal";
import { projects } from "./Projects";

const featured = projects.slice(0, 3);
const TYPED_WORDS = ["web.", "apps.", "experiences.", "interfaces."];

export default function Home() {
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <div>
      <section className="grid items-center gap-9 border-b border-j-line pb-12 lg:grid-cols-[1.5fr_.8fr] lg:gap-12 lg:pb-16">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-j-muted">
            <span className="h-2 w-2 rounded-full bg-[#a9d9bf]" aria-hidden="true" />
            Open to work <span aria-hidden="true">·</span> Bengaluru, India
          </div>
          <p className="mt-7 font-display text-xl font-semibold">
            Hey, I'm Jay. <span className="text-2xl text-[#d8b93e]" aria-hidden="true">✳</span>
          </p>
          <h1 className="mb-5 mt-2 font-display text-6xl font-bold leading-[.98] tracking-[-.06em] sm:text-7xl lg:text-[82px]">
            I build things
            <br />
            for the{" "}
            <span className="rounded bg-j-yellow px-2 text-[#24221a]">
              <TypingText phrases={TYPED_WORDS} />
            </span>
          </h1>
          <p className="max-w-xl text-sm leading-7 text-j-muted sm:text-base">
            A recent Computer Science graduate and aspiring Full Stack Developer. I enjoy turning ideas into useful,
            responsive digital experiences.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded border border-[#d9c15e] bg-j-yellow px-4 text-xs font-bold text-[#24221a] hover:bg-j-yellowHover"
            >
              <Code2 size={16} aria-hidden="true" />
              Explore projects
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/resume"
              className="inline-flex min-h-11 items-center gap-2 rounded border border-j-line bg-j-surface px-4 text-xs font-bold hover:bg-j-hover"
            >
              <Download size={16} aria-hidden="true" />
              View resume
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-5 text-xs font-semibold text-j-muted">
            <a className="inline-flex items-center gap-2 hover:text-j-text" href="https://github.com/jaykumar2004" target="_blank" rel="noreferrer">
              <GithubIcon size={16} aria-hidden="true" />
              GitHub
            </a>
            <a
              className="inline-flex items-center gap-2 hover:text-j-text"
              href="https://www.linkedin.com/in/jay-kumar-jangid-471893225/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon size={16} aria-hidden="true" />
              LinkedIn
            </a>
            <span className="inline-flex items-center gap-2">
              <Sparkles size={15} aria-hidden="true" />
              MERN Stack Developer
            </span>
          </div>
        </div>

        <aside className="rounded-lg border border-j-line bg-j-surface p-5 shadow-sm">
          <div className="flex justify-between text-[10px] font-extrabold tracking-widest text-j-muted">
            <span>QUICK INTRO</span>
            <span className="h-2 w-2 rounded-full bg-[#a9d9bf]" aria-hidden="true" />
          </div>
          <div className="my-6 grid h-16 w-16 rotate-[-4deg] place-items-center rounded-lg bg-j-yellow font-display text-2xl font-bold text-[#24221a]">
            JK
          </div>
          <h3 className="text-lg font-bold">Jay Kumar Jangid</h3>
          <p className="mt-1 text-xs text-j-muted">Frontend-focused Full Stack Developer</p>
          <div className="my-5 h-px bg-j-line" />
          {[
            ["Education", "B.Tech · CSE"],
            ["Graduated", "May 2025"],
            ["Currently", "Building & learning"],
          ].map(([k, v]) => (
            <div key={k} className="mt-3 flex justify-between gap-3 text-[11px]">
              <span className="text-j-muted">{k}</span>
              <strong className="text-right">{v}</strong>
            </div>
          ))}
        </aside>
      </section>

      <Reveal>
        <section className="pt-9">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold text-j-muted">
                <span className="h-2 w-2 rounded-full bg-[#a9d9bf]" aria-hidden="true" />
                Selected work
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight">Things I've built.</h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-1 text-xs font-bold text-j-muted hover:text-j-text">
              All projects <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.number} {...p} onDetails={() => setSelected(p)} />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10 flex flex-col items-start justify-between gap-5 rounded-lg border border-j-line bg-j-panel p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-j-muted">HAVE A PROJECT IN MIND?</p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight">
              Let's make something
              <br />
              useful together.
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded border border-[#d9c15e] bg-j-yellow px-4 text-xs font-bold text-[#24221a] hover:bg-j-yellowHover"
          >
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </Reveal>

      <ProjectModal project={selected} onClose={closeModal} />
    </div>
  );
}
