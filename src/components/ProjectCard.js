import React from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

export default function ProjectCard({ title, description, stack, github, live, number, onDetails }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-j-line bg-j-surface p-5 transition duration-200 motion-safe:hover:-translate-y-1 hover:border-[#c5b66f] hover:shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-j-muted">{number}</span>
        <div className="flex gap-3 text-j-muted">
          {github && (
            <a href={github} target="_blank" rel="noreferrer" aria-label={`${title} GitHub`}>
              <GithubIcon size={17} aria-hidden="true" />
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" aria-label={`${title} live demo`}>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <h3 className="mb-2 mt-6 break-words font-display text-xl font-bold">{title}</h3>
      <p className="min-h-[58px] break-words text-xs leading-6 text-j-muted">{description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((item) => (
          <span key={item} className="rounded border border-j-line px-2 py-1 text-[10px] font-semibold text-j-muted">
            {item}
          </span>
        ))}
      </div>
      {onDetails && (
        <button
          type="button"
          onClick={onDetails}
          className="mt-auto self-start pt-5 text-xs font-bold text-j-text underline-offset-4 hover:underline"
        >
          View details
        </button>
      )}
    </article>
  );
}
