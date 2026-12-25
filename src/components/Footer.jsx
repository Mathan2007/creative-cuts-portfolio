import React from "react";
import { siteConfig } from "../data/siteConfig.js";

const footerLinks = [
  ["Home", "#home"],
  ["Clients", "#clients"],
  ["Pricing", "#pricing"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand"><a className="wordmark" href="#home">creative<span>.</span>cuts01</a><p>Crafting stories, one frame at a time.</p></div>
        <div className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
        <a className="back-top" href="#home">Back to top ↑</a>
      </div>
      <div className="container footer-bottom"><span>© 2026 Creative Cuts. All Rights Reserved.</span><span>Made with intention, in India.</span></div>
    </footer>
  );
}
