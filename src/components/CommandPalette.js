import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const EMAIL = "jaykumarjangid@gmail.com";
const GITHUB = "https://github.com/jaykumar2004";
const LINKEDIN = "https://www.linkedin.com/in/jay-kumar-jangid-471893225/";

const PAGES = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Blogs", to: "/blogs" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
];

// Ctrl/Cmd + K opens a searchable list of pages and actions. Arrow keys move, Enter runs, Esc closes.
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  const actions = useMemo(
    () => [
      ...PAGES.map((page) => ({ label: `Go to ${page.label}`, run: () => navigate(page.to) })),
      { label: "Toggle theme", run: toggleTheme },
      { label: "Open GitHub", run: () => window.open(GITHUB, "_blank", "noopener,noreferrer") },
      { label: "Open LinkedIn", run: () => window.open(LINKEDIN, "_blank", "noopener,noreferrer") },
      { label: "Send an email", run: () => (window.location.href = `mailto:${EMAIL}`) },
    ],
    [navigate, toggleTheme]
  );

  const results = actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((value) => !value);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) return null;

  const runAt = (index) => {
    const item = results[index];
    if (!item) return;
    setOpen(false);
    item.run();
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(active);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-[15vh]"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-md overflow-hidden rounded-lg border border-j-line bg-j-surface shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onInputKey}
          placeholder="Type a command or page…"
          aria-label="Search commands"
          aria-controls="command-list"
          aria-activedescendant={results[active] ? `command-${active}` : undefined}
          className="w-full border-b border-j-line bg-transparent px-4 py-3 text-sm outline-none"
        />
        <ul id="command-list" role="listbox" className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-2 text-xs text-j-muted">No matches</li>}
          {results.map((action, i) => (
            <li
              key={action.label}
              id={`command-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => runAt(i)}
              className={`cursor-pointer rounded px-3 py-2 text-xs font-semibold ${i === active ? "bg-j-hover" : ""}`}
            >
              {action.label}
            </li>
          ))}
        </ul>
        <p className="border-t border-j-line px-4 py-2 text-[10px] text-j-muted">Ctrl/⌘ + K to toggle · Esc to close</p>
      </div>
    </div>
  );
}
