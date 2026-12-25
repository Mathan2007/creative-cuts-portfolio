import React from "react";
import { siteConfig, createWhatsAppLink } from "../data/siteConfig.js";

export default function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container contact-inner reveal">
        <div className="section-kicker"><span>04</span><span> / Your next story</span></div>
        <div className="contact-content">
          <p className="contact-overline">HAVE A GOOD ONE IN MIND?</p>
          <h2>Let&apos;s create<br />something <em>amazing.</em></h2>
          <p className="contact-description">Have an idea? Let&apos;s bring it to life with creative editing.</p>
          <a className="button button-light" href={createWhatsAppLink("Hi! I have an idea for a video project. Let's bring it to life.")} target="_blank" rel="noreferrer">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-links">
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer"><span>Instagram</span><span>@creative.cuts01 ↗</span></a>
          <a href={`mailto:${siteConfig.email}`}><span>Email</span><span>{siteConfig.email} ↗</span></a>
        </div>
        <span className="contact-watermark" aria-hidden="true">CC</span>
      </div>
    </section>
  );
}
