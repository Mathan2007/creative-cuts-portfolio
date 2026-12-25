import React from "react";
import { createWhatsAppLink } from "../data/siteConfig.js";

const packages = [
  {
    number: "01",
    name: "Short reel",
    duration: "20 seconds",
    price: "199",
    description: "A sharp little story, made for the scroll.",
    features: ["Basic video editing", "Smooth transitions", "Basic effects", "Social media-ready export"],
  },
  {
    number: "02",
    name: "Standard reel",
    duration: "30 seconds",
    price: "399",
    description: "More room to build a story that connects.",
    features: ["Professional video editing", "Creative transitions", "Effects and captions", "Engaging visual storytelling"],
    featured: true,
  },
  {
    number: "03",
    name: "Premium reel",
    duration: "1 minute",
    price: "699",
    description: "A considered, cinematic cut from start to finish.",
    features: ["Advanced video editing", "Cinematic transitions", "Professional effects", "Detailed storytelling", "High-quality final export"],
  },
];

export default function Pricing() {
  return (
    <section className="pricing-section section-pad" id="pricing">
      <div className="container">
        <div className="pricing-heading reveal">
          <div><div className="section-kicker"><span>03</span><span> / Clear & simple</span></div><h2>Choose Your<br /><em>Perfect Edit.</em></h2></div>
          <p>Professional editing. Transparent pricing.<br />Creative results.</p>
        </div>
        <div className="pricing-grid">
          {packages.map((item) => (
            <article key={item.number} className={`price-card reveal${item.featured ? " price-card-featured" : ""}`}>
              <div className="price-card-top"><span>PACKAGE {item.number}</span>{item.featured && <span className="popular-label">MOST POPULAR</span>}</div>
              <h3>{item.name}</h3>
              <p className="price-duration">{item.duration} of finished video</p>
              <p className="price-value"><span>₹</span>{item.price}<small> / edit</small></p>
              <p className="price-description">{item.description}</p>
              <div className="price-divider" />
              <ul>{item.features.map((feature) => <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>)}</ul>
              <a className={`price-button${item.featured ? " price-button-featured" : ""}`} href={createWhatsAppLink([
                "Hi! I'd like to get started with this package:",
                `Package: ${item.name}`,
                `Duration: ${item.duration}`,
                `Price: ₹${item.price}`,
                "Includes:",
                ...item.features.map((feature) => `- ${feature}`),
                "",
                "My project details:",
              ].join("\n"))} target="_blank" rel="noreferrer">
                Get started <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-footnote reveal">Need something a little different? <a href={createWhatsAppLink("Hi! I have a custom video editing project in mind.")} target="_blank" rel="noreferrer">Let&apos;s talk about a custom edit <span aria-hidden="true">↗</span></a></p>
      </div>
    </section>
  );
}
