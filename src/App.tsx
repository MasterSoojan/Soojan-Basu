import { useCallback, useEffect, useRef, useState } from "react";
import type { DomainFocus, LabId } from "./content/labs";
import { useTheme } from "./hooks/useTheme";
import { SiteHeader } from "./components/SiteHeader";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Personal } from "./components/Personal";
import { Contact, SiteFooter } from "./components/Contact";
import { RecursionToast } from "./components/RecursionToast";
import { ArchitectureLabModal } from "./components/ArchitectureLabModal";
import { CommandPalette } from "./components/CommandPalette";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeDomain, setActiveDomain] = useState<DomainFocus>("all");
  const [activeLab, setActiveLab] = useState<LabId | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const restoreFocus = useCallback(() => {
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && prev.isConnected) {
      window.setTimeout(() => prev.focus({ preventScroll: true }), 0);
    }
  }, []);

  const openLab = useCallback((labId: LabId) => {
    if (document.activeElement instanceof HTMLElement) {
      previousFocusRef.current = document.activeElement;
    }
    setCmdOpen(false);
    setActiveLab(labId);
  }, []);

  const closeLab = useCallback(() => {
    setActiveLab(null);
    restoreFocus();
  }, [restoreFocus]);

  const openCommandPalette = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      previousFocusRef.current = document.activeElement;
    }
    setActiveLab(null);
    setCmdOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCmdOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (cmdOpen) {
          closeCommandPalette();
        } else {
          openCommandPalette();
        }
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [cmdOpen, closeCommandPalette, openCommandPalette]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={openCommandPalette}
      />
      <main id="main" className="page-shell" tabIndex={-1}>
        <Hero
          activeDomain={activeDomain}
          onSelectDomain={setActiveDomain}
          onOpenLab={openLab}
        />
        <Experience activeDomain={activeDomain} onOpenLab={openLab} />
        <Projects activeDomain={activeDomain} onOpenLab={openLab} />
        <Skills activeDomain={activeDomain} />
        <Education />
        <Personal />
        <Contact />
      </main>
      <SiteFooter />
      <RecursionToast />
      <ArchitectureLabModal
        activeLab={activeLab}
        onSelectLab={setActiveLab}
        onClose={closeLab}
      />
      <CommandPalette
        open={cmdOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        onClose={closeCommandPalette}
        onOpenLab={openLab}
      />
    </>
  );
}
