import React from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

// The PDF is bundled in public/, so the buttons work without Google Drive.
const RESUME_URL = "/Jay-Kumar-Jangid-Resume.pdf";
// Google Drive folder that holds the resume.
const DRIVE_URL = "https://drive.google.com/drive/folders/1BtrTdz5YHX2sdxu2VutEQAJd1UvEQm2n";

const summary = [
  {
    heading: "PROFILE",
    text: "Computer Science graduate with hands-on experience building responsive web interfaces and MERN stack applications.",
  },
  {
    heading: "CORE SKILLS",
    text: "JavaScript · React · Node.js · Express.js · MongoDB · HTML · CSS · Tailwind CSS · REST APIs · Git",
  },
  {
    heading: "EXPERIENCE",
    text: "Frontend Developer Intern — CELEBAL TECHNOLOGIES, Jaipur (May 2024 – Aug 2024)",
  },
  {
    heading: "EDUCATION",
    text: "B.Tech, Computer Science & Engineering — Poornima College of Engineering (2021 – 2025)",
  },
];

export default function Resume() {
  return (
    <div className="max-w-3xl">
      <SectionHeading
        eyebrow="THE SHORT VERSION"
        title="Resume."
        description="A quick overview of my education, experience, skills and selected work."
      />
      <div className="rounded-lg border border-j-line bg-j-surface p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-md bg-j-yellow text-[#25231c]" aria-hidden="true">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Jay Kumar Jangid</h2>
            <p className="text-xs text-j-muted">Full Stack Developer · Fresher</p>
          </div>
          <span className="ml-auto rounded border border-j-line px-2 py-1 text-[10px] font-bold text-j-muted">PDF</span>
        </div>
        <div className="my-6 h-px bg-j-line" />
        {summary.map(({ heading, text }) => (
          <div key={heading} className="mb-5">
            <h3 className="mb-2 text-xs font-extrabold tracking-wider">{heading}</h3>
            <p className="text-xs leading-6 text-j-muted">{text}</p>
          </div>
        ))}
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            className="inline-flex min-h-11 items-center gap-2 rounded border border-[#d9c15e] bg-j-yellow px-4 text-xs font-bold text-[#24221a] hover:bg-j-yellowHover"
            href={RESUME_URL}
            download
          >
            <Download size={16} aria-hidden="true" />
            Download PDF
          </a>
          <a
            className="inline-flex items-center gap-1 text-xs font-bold text-j-muted hover:text-j-text"
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            className="inline-flex items-center gap-1 text-xs font-bold text-j-muted hover:text-j-text"
            href={DRIVE_URL}
            target="_blank"
            rel="noreferrer"
          >
            View on Google Drive <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
