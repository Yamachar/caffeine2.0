"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const HERO_FRAME_COUNT = 199;

function getHeroFramePath(frameNumber) {
  return `/caffeine-header/ezgif-frame-${String(frameNumber).padStart(3, "0")}.jpg`;
}

const features = [
  {
    icon: "bean",
    title: "Single-Origin Precision",
    description: "We roast in small batches and dial every cup for a deeper, cleaner flavor profile.",
  },
  {
    icon: "speed",
    title: "Fast Without Compromise",
    description: "From mobile order to pickup, your drink is crafted quickly while keeping barista-level quality.",
  },
  {
    icon: "heart",
    title: "Built Around Community",
    description: "Our cafes are designed as warm local hubs where good coffee and good people meet daily.",
  },
];

const baristas = [
  { name: "Andre", role: "Head Barista" },
  { name: "Laura", role: "Latte Artist" },
  { name: "Mark", role: "Coffee Coach" },
  { name: "Kai", role: "Espresso Specialist" },
  { name: "Sara", role: "Roastery Lead" },
];

const beans = [
  { left: 6, top: 66, speed: 0.35, size: 18 },
  { left: 14, top: 61, speed: 0.45, size: 16 },
  { left: 21, top: 70, speed: 0.26, size: 20 },
  { left: 30, top: 65, speed: 0.4, size: 14 },
  { left: 69, top: 63, speed: 0.5, size: 18 },
  { left: 78, top: 69, speed: 0.3, size: 20 },
  { left: 87, top: 64, speed: 0.42, size: 15 },
  { left: 74, top: 56, speed: 0.2, size: 13 },
];

export default function HomePage() {
  const [motion, setMotion] = useState({ x: 0, y: 0, scroll: 0 });
  const [heroProgress, setHeroProgress] = useState(0);
  const heroShellRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const preloadTimer = window.setTimeout(() => {
      for (let i = 1; i <= HERO_FRAME_COUNT; i += 1) {
        if (cancelled) break;
        const frame = new window.Image();
        frame.src = getHeroFramePath(i);
      }
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(preloadTimer);
    };
  }, []);

  useEffect(() => {
    let mouseFrame = null;
    let scrollFrame = null;

    const onMouseMove = (event) => {
      if (mouseFrame) return;
      mouseFrame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        setMotion((prev) => ({ ...prev, x, y }));
        mouseFrame = null;
      });
    };

    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        const scrollY = window.scrollY || 0;
        const heroShell = heroShellRef.current;
        let nextHeroProgress = 0;

        if (heroShell) {
          const heroTop = heroShell.offsetTop;
          const heroScrollable = Math.max(heroShell.offsetHeight - window.innerHeight, 1);
          nextHeroProgress = Math.min(Math.max((scrollY - heroTop) / heroScrollable, 0), 1);
        }

        setMotion((prev) => ({ ...prev, scroll: scrollY }));
        setHeroProgress(nextHeroProgress);
        scrollFrame = null;
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      if (mouseFrame) cancelAnimationFrame(mouseFrame);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
    };
  }, []);

  const revealProgress = Math.max(0, Math.min((motion.scroll - 220) / 360, 1));
  const frameProgress = heroProgress;
  const currentFrame = Math.round(frameProgress * (HERO_FRAME_COUNT - 1)) + 1;
  const currentHeroFrame = getHeroFramePath(currentFrame);

  const previewCupStyle = useMemo(() => {
    const tx = (1 - revealProgress) * 38;
    const ty = (1 - revealProgress) * 42;
    const rotate = 16 - revealProgress * 16;
    return {
      transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rotate}deg) scale(${0.8 + revealProgress * 0.2})`,
      opacity: revealProgress,
    };
  }, [revealProgress]);

  return (
    <main className="page">
      <section id="top" className="hero-scroll-shell" ref={heroShellRef}>
        <div className="hero hero-sticky">
          <div className="hero-frame-wrap" aria-hidden="true">
            <img className="hero-frame" src={currentHeroFrame} alt="" draggable="false" loading="eager" />
          </div>
          <div className="hero-halo" />

          {beans.map((bean, index) => {
            const driftX = motion.x * bean.speed * 22;
            const driftY = heroProgress * bean.speed * 190;
            return (
              <span
                key={index}
                className="bean"
                style={{
                  left: `${bean.left}%`,
                  top: `${bean.top}%`,
                  width: `${bean.size}px`,
                  height: `${bean.size * 0.62}px`,
                  transform: `translate3d(${driftX}px, ${driftY}px, 0) rotate(${driftX * 1.8}deg)`,
                }}
              />
            );
          })}

          <div className="hero-copy">
            <p className="label">Spatial Brew Experience</p>
            <h1>Your Daily Kick, Reimagined.</h1>
            <p>
              A modern coffee ritual crafted with specialty beans, immersive cafes, and seamless mobile ordering.
            </p>
            <div className="cta-row">
              <Link className="button primary" href="/menu">
                Explore Menu
              </Link>
              <Link className="button ghost" href="/kohvikud">
                Find Locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="features section-glass">
        <div className="section-head">
          <p className="label">Why Caffeine?</p>
          <h2>Craft quality with a modern spatial touch.</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="glass-card feature-card">
              <div className={`icon icon-${feature.icon}`} aria-hidden="true" />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="locations" className="barista-section">
        <div className="section-head">
          <p className="label">Meie Baristad</p>
          <h2>The people behind every memorable cup.</h2>
        </div>

        <div className="barista-scroll" role="list">
          {baristas.map((barista, index) => (
            <article key={barista.name} role="listitem" className="barista-card">
              <div className="barista-photo" style={{ backgroundPosition: `${index * 14}% 42%` }} />
              <h3>{barista.name}</h3>
              <p>{barista.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sustainability" className="story-grid">
        <article className="glass-card statement-card">
          <h2>Meie juures kogunevad kohvisobrad!</h2>
          <p>
            We source ethically, roast responsibly, and create spaces where every visit feels warm and intentional.
          </p>
          <button className="button primary">Meet Our Team</button>
        </article>

        <article className="glass-card video-card">
          <span className="video-badge">Now Playing</span>
          <h3>How to choose your coffee beans</h3>
          <div className="video-play" aria-hidden="true">
            ▶
          </div>
        </article>

        <article className="glass-card quote-card">
          <h3>Andre Speaks</h3>
          <p>
            "The right cup starts with listening to what you need today - bold, smooth, or something experimental."
          </p>
        </article>
      </section>

      <section id="about-us" className="menu-preview section-glass">
        <div className="menu-text">
          <p className="label">Menu Preview</p>
          <h2>From espresso classics to signature seasonal drinks.</h2>
          <p>
            Scroll-triggered transitions bring the hero cup into this section, guiding attention from atmosphere to menu discovery.
          </p>
          <Link className="button primary" href="/menu">
            View Full Menu
          </Link>
        </div>

        <div className="preview-cup-stage" aria-hidden="true">
          <div className="cup preview-cup" style={previewCupStyle}>
            <span className="cup-lid" />
            <span className="cup-rim" />
            <span className="cup-body" />
            <span className="cup-sleeve">
              <strong>MENU</strong>
            </span>
          </div>
        </div>
      </section>

      <section id="careers" className="visit-grid">
        <article className="visit-card">
          <h2>Visit our cafes</h2>
          <p>
            Designed for work breaks, catch-ups, and quiet moments. Find your nearest Caffeine and step into the aroma.
          </p>
          <Link className="button primary" href="/kohvikud">
            Find a Cafe
          </Link>
        </article>
        <article className="visit-photo" aria-hidden="true" />
      </section>

    </main>
  );
}
