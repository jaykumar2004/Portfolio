import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

// Shows the full details of one project. Closes on Esc, a backdrop click, or the Close button.
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="w-full max-w-lg rounded-lg border border-j-line bg-j-surface p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="text-[11px] font-bold text-j-muted">{project.number}</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-j-line px-3 py-1 text-xs font-bold hover:bg-j-hover"
          >
            Close
          </button>
        </div>
        <h2 id="project-modal-title" className="mt-4 font-display text-2xl font-bold">
          {project.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-j-muted">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span key={item} className="rounded border border-j-line px-2 py-1 text-[10px] font-semibold text-j-muted">
              {item}
            </span>
          ))}
        </div>
        {(project.live || project.github) && (
          <div className="mt-6 flex flex-wrap gap-5 text-xs font-bold">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                Live demo <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                <GithubIcon size={14} aria-hidden="true" />
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
