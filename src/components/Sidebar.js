import React from "react";
import { NavLink } from "react-router-dom";
import { Home, UserRound, PanelsTopLeft, BookOpen, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const links = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/about", label: "About", icon: UserRound },
  { to: "/projects", label: "Projects", icon: PanelsTopLeft },
  { to: "/blogs", label: "Blogs", icon: BookOpen },
  { to: "/resume", label: "Resume", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
];

// Mobile: the sidebar sits in normal flow at the top of the page (no fixed-position offset hacks).
// Desktop (md+): it becomes a fixed 270px column on the left.
export default function Sidebar() {
  return (
    <aside className="relative z-40 border-b border-j-line bg-j-sidebar px-3 py-3 md:fixed md:inset-y-0 md:left-0 md:w-[270px] md:border-b-0 md:border-r md:px-4 md:py-0">
      <div className="flex min-h-10 items-center gap-3 md:h-[68px] md:border-b md:border-j-line">
        <div className="grid h-8 w-8 grid-cols-2 grid-rows-2 gap-[2px] rounded border border-j-text p-[3px]" aria-hidden="true">
          <i className="rounded-sm bg-[#f2d45f]" />
          <i className="rounded-sm bg-[#8ca7f5]" />
          <i className="rounded-sm bg-[#b3d99a]" />
          <i className="rounded-sm bg-[#ef9e8d]" />
        </div>
        <span className="font-display text-lg font-bold tracking-tight">JAY.DEV</span>
        <span className="ml-auto hidden text-xs font-semibold text-j-muted md:block">PORTFOLIO</span>
      </div>

      {/* Navigation stays visible on mobile and scrolls horizontally instead of collapsing into a menu. */}
      <nav aria-label="Main navigation" className="mt-3 flex gap-1 overflow-x-auto pb-1 md:mt-6 md:flex-col md:gap-2 md:overflow-visible md:pb-0">
        <p className="hidden px-3 pb-1 text-[10px] font-bold uppercase tracking-[1.3px] text-j-muted md:block">Menu</p>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 rounded-md px-3 py-2.5 text-xs font-bold transition-colors md:gap-3 md:px-3 md:py-3 md:text-sm ${
                isActive ? "bg-j-active text-j-activeText" : "text-j-text hover:bg-j-hover"
              }`
            }
          >
            <Icon size={17} strokeWidth={2} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-5 hidden border-t border-j-line pt-4 md:block">
        <div className="flex items-center gap-2 rounded-md border border-j-line bg-j-surface px-3 py-3 text-[11px] font-semibold">
          <span className="h-2 w-2 rounded-full bg-[#a9d9bf]" aria-hidden="true" />
          Available for opportunities
        </div>
        <div className="mt-4 flex gap-4 px-2 text-xs text-j-muted">
          <a className="hover:text-j-text" href="https://github.com/jaykumar2004" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <GithubIcon size={16} aria-hidden="true" />
          </a>
          <a className="hover:text-j-text" href="https://www.linkedin.com/in/jay-kumar-jangid-471893225/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <LinkedinIcon size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="mt-5 px-2 text-[10px] text-j-muted">© {new Date().getFullYear()} Jay Kumar</p>
      </div>
    </aside>
  );
}
