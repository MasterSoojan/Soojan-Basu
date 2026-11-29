import { useEffect, useRef, useState } from "react";
import { Search, Sun, Moon } from "lucide-react";
import { profile } from "../content/portfolio";

const links = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

type SiteHeaderProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCommandPalette?: () => void;
};

/**
 * Floating precision command dock with active section indicator,
 * global Cmd/Ctrl+K palette trigger, keyboard-accessible mobile drawer,
 * and dark/light theme toggle.
 */
export function SiteHeader({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const navigation = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) navigation.current?.querySelector("a")?.focus();
  }, [open]);

  useEffect(() => {
    const sections = links
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.4] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function visitSection(id: string) {
    setOpen(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="header-inner">
        <a
          className="wordmark"
          href="#home"
          onClick={() => visitSection("home")}
          aria-label={`${profile.initials}. — ${profile.name}, home`}
        >
          <span className="wordmark-dot" aria-hidden="true" />
          <span>
            {profile.initials}
            <span className="wordmark-accent">.</span>
          </span>
          <span className="wordmark-meta">LAB // 2027</span>
        </a>

        <nav
          id="main-nav"
          ref={navigation}
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          {links.map(([id, label]) => (
            <a
              href={`#${id}`}
              key={id}
              className={activeId === id ? "is-active" : undefined}
              onClick={() => visitSection(id)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title="Open command palette (Ctrl+K or Cmd+K)"
          >
            <Search size={14} aria-hidden="true" />
            <span className="cmd-trigger-label">Command</span>
            <kbd className="cmd-kbd">⌘K</kbd>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>

          <button
            id="menu-toggle"
            ref={menu}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
