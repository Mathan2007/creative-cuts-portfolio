import React, { useEffect, useRef, useState } from "react";

export default function Stats() {
  const [count, setCount] = useState(0);
  const sectionRef = useRef(null);
  const targetCount = 20;

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return undefined;
    let frameId;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const start = performance.now();
      const duration = 1500;
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(Math.round(eased * targetCount));
        if (progress < 1) frameId = requestAnimationFrame(update);
      };
      frameId = requestAnimationFrame(update);
      observer.disconnect();
    }, { threshold: 0.45 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="stats-section" id="clients" ref={sectionRef} aria-label="Happy clients">
      <div className="container stats-inner reveal">
        <div className="stats-label"><span className="section-kicker"><span>02</span><span> / Good company</span></span><p>Great stories start<br />with great people.</p></div>
        <div className="stats-number" aria-label="20 plus happy clients"><span>{count}</span><sup>+</sup></div>
        <div className="stats-copy"><h2>Happy<br /><em>clients.</em></h2><p>More than 20 clients have trusted me with their stories.</p></div>
      </div>
    </section>
  );
}
