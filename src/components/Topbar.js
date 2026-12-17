import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { ACCENTS, useTheme } from "../context/ThemeContext";

const titles = {
  "/": "Dashboard",
  "/about": "About",
  "/projects": "Projects",
  "/blogs": "Blogs",
  "/resume": "Resume",
  "/contact": "Contact",
};

export default function Topbar() {
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const { pathname } = useLocation();
  const title = titles[pathname] || (pathname.startsWith("/blogs/") ? "Blogs" : "Dashboard");
  const nextTheme = theme === "light" ? "dark" : "light";

  // Keep the browser tab title in sync with the current page.
  useEffect(() => {
    document.title = `${title} · Jay Kumar`;
  }, [title]);

  return (
    <header className="sticky top-0 z-30 flex h-12 items-center justify-between border-b border-j-line bg-j-bg/95 px-5 backdrop-blur sm:px-8 md:h-[68px] md:px-8 lg:px-12">
      <span className="text-xs font-semibold">{title}</span>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2" role="group" aria-label="Accent color">
          {Object.entries(ACCENTS).map(([key, option]) => (
            <button
              key={key}
              type="button"
              onClick={() => setAccent(key)}
              aria-label={`Use ${option.label} accent`}
              aria-pressed={accent === key}
              title={`${option.label} accent`}
              className={`h-5 w-5 rounded-full border border-j-line ${
                accent === key ? "ring-2 ring-j-text ring-offset-2 ring-offset-j-bg" : ""
              }`}
              style={{ backgroundColor: `rgb(${option.main})` }}
            />
          ))}
        </div>
        <span className="mx-1 h-5 w-px bg-j-line" aria-hidden="true" />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${nextTheme} theme`}
          title={`Switch to ${nextTheme} theme`}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-j-line bg-j-surface text-j-text transition hover:bg-j-hover"
        >
          {theme === "light" ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
