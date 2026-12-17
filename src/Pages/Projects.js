import React, { useCallback, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import TipCalculator from "../components/TipCalculator";
import GitHubActivity from "../components/GitHubActivity";
import Reveal from "../components/Reveal";

export const projects = [
  {
    number: "01",
    title: "Dev Tinder",
    description:
      "A MERN-based developer networking application with authentication, profile discovery, connection requests and real-time chat.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Socket.io"],
    live: "https://devtinder-wmma.onrender.com",
    github: "https://github.com/jaykumar2004/Dev-Tinder",
  },
  {
    number: "02",
    title: "Netflix GPT",
    description:
      "A streaming-platform-inspired interface for browsing titles and exploring an AI-powered movie search experience.",
    stack: ["React", "JavaScript", "Tailwind CSS", "API"],
    live: "https://netflix-n7nu.vercel.app/",
    github: "https://github.com/jaykumar2004/Netflix",
  },
  {
    number: "03",
    title: "Game Discovery Platform",
    description: "A game discovery app with category filters and API-powered game information in a responsive layout.",
    stack: ["React", "Tailwind CSS", "REST API"],
    live: "https://game-listing-website-roan.vercel.app/",
    github: "https://github.com/jaykumar2004/Game_Listing_Website",
  },
  {
    number: "04",
    title: "Daily Planner",
    description: "A productivity interface for managing todos, schedules and daily progress with browser storage.",
    stack: ["React", "Tailwind CSS", "LocalStorage"],
  },
  {
    number: "05",
    title: "Swiggy UI Clone",
    description: "A food-ordering interface exploring reusable React components, routing, API data and loading skeletons.",
    stack: ["React", "React Router", "Tailwind CSS"],
  },
  {
    number: "06",
    title: "To-Do List",
    description:
      "A To-Do List app built with Redux Toolkit (RTK) for efficient state management. Users can add, edit, and delete tasks with a seamless and responsive UI. Designed for productivity with a smooth user experience.",
    stack: ["Redux Toolkit"],
    live: "https://to-do-list-by-rtk.vercel.app/",
    github: "https://github.com/jaykumar2004/To_Do_List_By_RTK",
  },
  {
    number: "07",
    title: "Chat App",
    description:
      "Chat App is a real-time messaging platform built using Socket.IO, enabling instant communication between users. It supports features like live message exchange, user join/leave notifications, and dynamic chat rooms.",
    stack: ["Socket.IO"],
    live: "https://chat-app-bgpv.vercel.app/",
    github: "https://github.com/jaykumar2004/Chat-App",
  },
];

const FILTERS = ["All", "React", "Node.js", "Tailwind CSS", "REST API"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visible = filter === "All" ? projects : projects.filter((p) => p.stack.includes(filter));

  return (
    <div>
      <SectionHeading
        eyebrow="SELECTED WORK"
        title="Projects & experiments."
        description="A collection of things I've built while learning, experimenting and solving problems."
      />

      <div role="group" aria-label="Filter projects by technology" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded border px-3 py-2 text-xs font-bold transition ${
              filter === f ? "border-j-text bg-j-active text-j-activeText" : "border-j-line bg-j-surface hover:bg-j-hover"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {visible.map((p) => (
          <Reveal key={p.number} className="h-full">
            <ProjectCard {...p} onDetails={() => setSelected(p)} />
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-4">
        <Reveal>
          <TipCalculator />
        </Reveal>
        <Reveal>
          <GitHubActivity />
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </div>
  );
}
