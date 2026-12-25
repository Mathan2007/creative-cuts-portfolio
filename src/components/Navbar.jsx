import React, { useState } from "react";
import { siteConfig, createWhatsAppLink } from "../data/siteConfig.js";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Clients", "#clients"],
  ["Pricing", "#pricing"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${siteConfig.brand} home`}>
          creative<span>.</span>cuts01
        </a>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <div className={`nav-content${menuOpen ? " is-open" : ""}`}>
          <div className="nav-links">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
          </div>
          <a className="nav-cta" href={createWhatsAppLink("Hi! I'd love to talk about a video project.")} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
