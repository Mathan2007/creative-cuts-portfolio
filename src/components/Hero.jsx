import React from "react";
import { createWhatsAppLink } from "../data/siteConfig.js";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <span className="hero-word" aria-hidden="true">
        <span className="hero-word-track">
          <span className="hero-word-group">
            <span>EDITOR</span><span>EDITOR</span><span>EDITOR</span><span>EDITOR</span>
          </span>
          <span className="hero-word-group">
            <span>EDITOR</span><span>EDITOR</span><span>EDITOR</span><span>EDITOR</span>
          </span>
        </span>
      </span>
      <div className="container hero-inner">
        <div className="hero-visual">
          <img className="hero-portrait" src="/images/hero-portrait.png" alt="Portrait of the creative.cuts01 video editor" />
        </div>
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> Independent video editor <span className="eyebrow-place">— India</span></div>
          <h1>Turning Ideas<br />Into <em>Visual Stories.</em></h1>
          <p className="hero-intro">Creative video editing that transforms ordinary footage into extraordinary visual experiences.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#pricing">Explore pricing <span aria-hidden="true">↘</span></a>
            <a className="text-link" href={createWhatsAppLink("Hi! I'd love to collaborate on a video project.")} target="_blank" rel="noreferrer">Let&apos;s collaborate <span aria-hidden="true">↗</span></a>
          </div>
          <div className="availability"><span className="availability-dot" /> Available for projects <span className="availability-separator">·</span> Booking now</div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><i aria-hidden="true" /></a>
    </section>
  );
}
