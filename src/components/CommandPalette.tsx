import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Copy,
  Download,
  FlaskConical,
  Printer,
  RefreshCw,
  Search,
  SunMoon,
  X,
} from "lucide-react";
import { profile } from "../content/portfolio";
import { labSpecs } from "../content/labs";
import type { LabId } from "../content/labs";
import { useRecursionState } from "../hooks/useRecursionHref";
import { copyTextToClipboard } from "../utils/clipboard";

type CommandAction = {
  id: string;
  title: string;
  group: string;
  keywords: string;
  kind: "nav" | "lab" | "theme" | "copy" | "download" | "print" | "recurse";
  run: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onClose: () => void;
  onOpenLab: (labId: LabId) => void;
};

/**
 * Global Cmd/Ctrl+K Command Palette for jumping to sections, opening interactive
 * architecture labs, copying contact info, printing resume, or toggling theme.
 */
export function CommandPalette({
  open,
  theme,
  onToggleTheme,
  onClose,
  onOpenLab,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { recurseDeeper } = useRecursionState();

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      const target = document.getElementById(id);
      target?.scrollIntoView();
      target?.focus({ preventScroll: true });
    };

    const navItems: CommandAction[] = [
      {
        id: "nav-home",
        title: "Go to Hero & Identity",
        group: "Section",
        keywords: "home hero top intro",
        kind: "nav",
        run: () => jump("home"),
      },
      {
        id: "nav-experience",
        title: "Go to Experience",
        group: "Section",
        keywords: "experience internship humanize work",
        kind: "nav",
        run: () => jump("experience"),
      },
      {
        id: "nav-projects",
        title: "Go to Projects",
        group: "Section",
        keywords: "projects vrcookiez beacon vehicle disaster credify",
        kind: "nav",
        run: () => jump("projects"),
      },
      {
        id: "nav-skills",
        title: "Go to Toolkit & Skills",
        group: "Section",
        keywords: "skills toolkit python react esp32 aws",
        kind: "nav",
        run: () => jump("skills"),
      },
      {
        id: "nav-education",
        title: "Go to Education & Hackathons",
        group: "Section",
        keywords: "education cgpa bca sih hackathons",
        kind: "nav",
        run: () => jump("education"),
      },
      {
        id: "nav-beyond",
        title: "Go to Beyond Code",
        group: "Section",
        keywords: "personal chess cricket interests languages",
        kind: "nav",
        run: () => jump("beyond-code"),
      },
      {
        id: "nav-contact",
        title: "Go to Contact",
        group: "Section",
        keywords: "contact email connect",
        kind: "nav",
        run: () => jump("contact"),
      },
    ];

    const labItems: CommandAction[] = (Object.keys(labSpecs) as LabId[]).map(
      (id) => ({
        id: `lab-${id}`,
        title: `Inspect Lab: ${labSpecs[id].title}`,
        group: "Lab",
        keywords: `${labSpecs[id].code} ${labSpecs[id].title} lab simulator`,
        kind: "lab",
        run: () => {
          onClose();
          onOpenLab(id);
        },
      }),
    );

    const utilityItems: CommandAction[] = [
      {
        id: "util-theme",
        title: `Switch to ${theme === "dark" ? "Light (Draftsman)" : "Dark (Obsidian)"} Theme`,
        group: "Action",
        keywords: "theme dark light mode",
        kind: "theme",
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "util-copy-email",
        title: `Copy Email (${profile.email})`,
        group: "Action",
        keywords: "copy email mail clipboard",
        kind: "copy",
        run: () => {
          void copyTextToClipboard(profile.email);
          onClose();
        },
      },
      {
        id: "util-download-resume",
        title: "Download PDF Resume",
        group: "Action",
        keywords: "resume pdf download cv",
        kind: "download",
        run: () => {
          onClose();
          window.open(profile.resume, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "util-print",
        title: "Print One-Page Resume (Ctrl+P)",
        group: "Action",
        keywords: "print resume pdf page",
        kind: "print",
        run: () => {
          onClose();
          window.setTimeout(() => window.print(), 120);
        },
      },
      {
        id: "util-recurse",
        title: "Trigger Recursion Call-Stack Debugger",
        group: "Easter Egg",
        keywords: "recursion portfolio stack overflow droste",
        kind: "recurse",
        run: () => {
          onClose();
          recurseDeeper();
        },
      },
    ];

    return [...labItems, ...navItems, ...utilityItems];
  }, [onClose, onOpenLab, onToggleTheme, recurseDeeper, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  function renderIcon(kind: CommandAction["kind"]) {
    switch (kind) {
      case "lab":
        return <FlaskConical size={15} aria-hidden="true" />;
      case "theme":
        return <SunMoon size={15} aria-hidden="true" />;
      case "copy":
        return <Copy size={15} aria-hidden="true" />;
      case "download":
        return <Download size={15} aria-hidden="true" />;
      case "print":
        return <Printer size={15} aria-hidden="true" />;
      case "recurse":
        return <RefreshCw size={15} aria-hidden="true" />;
      default:
        return <ArrowRight size={15} aria-hidden="true" />;
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            setSelectedIndex((prev) =>
              filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
            );
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setSelectedIndex((prev) =>
              filtered.length === 0
                ? 0
                : (prev - 1 + filtered.length) % filtered.length,
            );
          } else if (event.key === "Enter" && filtered[selectedIndex]) {
            event.preventDefault();
            filtered[selectedIndex].run();
          }
        }}
      >
        <div className="cmd-input-row">
          <Search size={16} className="muted" aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            Search sections, interactive labs, or actions
          </label>
          <input
            id="cmd-palette-input"
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Jump to section, open lab, print resume..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <ul className="cmd-list" role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li
              className="muted"
              style={{ padding: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}
            >
              No matching commands found.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === selectedIndex}
                  className={`cmd-item-btn${idx === selectedIndex ? " is-active" : ""}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.run}
                >
                  <span className="cmd-item-main">
                    {renderIcon(item.kind)}
                    <span className="cmd-item-title">{item.title}</span>
                  </span>
                  <span className="cmd-item-group">{item.group}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
