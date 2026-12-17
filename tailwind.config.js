// Colors read CSS variables (defined in src/styles/index.css) so the light/dark toggle works.
// Replace the placeholder values in index.css with your own palette.
const j = (name) => `rgb(var(--j-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "j-bg": j("bg"),
        "j-surface": j("surface"),
        "j-sidebar": j("sidebar"),
        "j-panel": j("panel"),
        "j-line": j("line"),
        "j-text": j("text"),
        "j-muted": j("muted"),
        "j-hover": j("hover"),
        "j-active": j("active"),
        "j-activeText": j("activeText"),
        "j-yellow": j("yellow"),
        "j-yellowHover": j("yellowHover"),
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "sans-serif"],
      },
    },
  },
  plugins: [],
};
