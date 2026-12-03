/** @jsxImportSource react */
import { profile } from "../content/portfolio";
import { useRecursionState } from "../hooks/useRecursionHref";

/**
 * Shared GitHub, self-referential Portfolio (recursion demo), and LinkedIn links
 * rendered consistently across Hero and SiteFooter.
 */
export function ExternalProfiles() {
  const { nextHref, handleLinkClick } = useRecursionState();
  return (
    <>
      <a href={profile.github} target="_blank" rel="noreferrer">
        GitHub ↗
      </a>
      <a
        href={nextHref}
        onClick={handleLinkClick}
        title="Portfolio website (Recursion demo)"
        aria-label="Portfolio link (Recursion demonstration)"
      >
        Portfolio ↗
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        LinkedIn ↗
      </a>
    </>
  );
}
