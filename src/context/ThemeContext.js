import React, { createContext, useContext, useEffect, useState } from "react";

const THEME_KEY = "portfolio-theme";
const ACCENT_KEY = "portfolio-accent";

// Accent colors are "R G B" triplets. They replace the yellow highlight used across the site.
export const ACCENTS = {
  yellow: { label: "Yellow", main: "242 212 95", hover: "235 201 74" },
  mint: { label: "Mint", main: "169 217 191", hover: "146 201 167" },
  blue: { label: "Blue", main: "140 167 245", hover: "118 147 230" },
  coral: { label: "Coral", main: "239 158 141", hover: "225 136 118" },
};

const ThemeContext = createContext(null);

// Saved choice wins; otherwise follow the OS color scheme.
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (e) {
    // Storage can be unavailable (e.g. some private-browsing modes).
  }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function getInitialAccent() {
  try {
    const saved = localStorage.getItem(ACCENT_KEY);
    if (saved && ACCENTS[saved]) return saved;
  } catch (e) {
    // Ignore storage errors and use the default.
  }
  return "yellow";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [accent, setAccent] = useState(getInitialAccent);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // Ignore write failures; the theme still applies for this visit.
    }
  }, [theme]);

  useEffect(() => {
    const { main, hover } = ACCENTS[accent];
    document.documentElement.style.setProperty("--j-yellow", main);
    document.documentElement.style.setProperty("--j-yellowHover", hover);
    try {
      localStorage.setItem(ACCENT_KEY, accent);
    } catch (e) {
      // Ignore write failures.
    }
  }, [accent]);

  const toggleTheme = () => setTheme((value) => (value === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, accent, setAccent }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}
