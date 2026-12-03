import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Printer } from "lucide-react";
import { profile } from "../content/portfolio";
import { copyTextToClipboard } from "../utils/clipboard";
import { BentoPanel } from "./BentoPanel";
import { ExternalProfiles } from "./ExternalProfiles";

/**
 * Call-to-action contact panel with direct email links, one-click clipboard
 * copy button, resume download, and accessible live feedback.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (await copyTextToClipboard(profile.email)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <BentoPanel
      as="section"
      id="contact"
      tabIndex={-1}
      className="contact-card"
      aria-labelledby="contact-title"
      reticles
    >
      <p className="eyebrow">06 / Let's connect</p>
      <h2 id="contact-title">
        Have something
        <br />
        <span>worth building?</span>
      </h2>
      <p>
        I'm looking for software engineering and AI engineering opportunities
        where I can put my foundations into practice.
      </p>

      <div className="actions">
        <a className="button primary" href={`mailto:${profile.email}`}>
          <span>Start a conversation</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="button secondary" href={profile.resume} download>
          <Download size={16} aria-hidden="true" />
          <span>Download resume</span>
        </a>
      </div>

      <div className="email-pill">
        <a
          className="email-pill-link"
          href={`mailto:${profile.email}`}
          title="Send email"
        >
          {profile.email}
        </a>
        <button
          type="button"
          className={`email-pill-copy ${copied ? "is-copied" : ""}`}
          onClick={handleCopy}
          title={copied ? "Copied to clipboard!" : "Copy email address"}
          aria-label={
            copied
              ? "Email address copied to clipboard"
              : "Copy email address"
          }
        >
          {copied ? (
            <Check size={15} aria-hidden="true" />
          ) : (
            <Copy size={15} aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </div>
    </BentoPanel>
  );
}

/**
 * Global site footer with copyright, location, external profiles,
 * print-to-resume trigger, and scroll-to-top anchor.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}{" "}
        <span>· {profile.location}</span>
      </p>
      <div className="site-footer-links">
        <ExternalProfiles />
        <button
          type="button"
          className="footer-print-btn"
          onClick={() => window.print()}
        >
          <Printer
            size={13}
            style={{ display: "inline", verticalAlign: "-2px", marginRight: "4px" }}
            aria-hidden="true"
          />
          Print Resume
        </button>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
