import React from "react";

export default function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="container about-grid">
        <div className="about-aside reveal">
          <div className="section-kicker"><span>01</span><span> / A little about me</span></div>
          <figure className="about-portrait">
            <div className="about-logo-frame">
              <img src="/images/creative-cuts-logo.png" alt="Creative Cuts video editing logo" loading="lazy" />
            </div>
            <figcaption>Behind the edits <span>— creative.cuts01</span></figcaption>
          </figure>
        </div>
        <div className="about-content reveal">
          <h2>Behind Every Frame,<br />There&apos;s <em>a Story.</em></h2>
          <div className="about-lower">
            <p>I&apos;m a freelance video editor passionate about creating engaging visual experiences. From cinematic edits to social media reels, I transform ideas into compelling content through creative storytelling, smooth transitions, and attention to detail.</p>
            <div className="about-signoff"><span className="signoff-line" /> Thoughtful edits. Stories that stay.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
