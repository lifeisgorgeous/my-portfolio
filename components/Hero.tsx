import React, { useEffect, useRef } from 'react';
import { heroData } from '../portfolio';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.classList.add('hero--visible');
    });
  }, []);

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow font-mono">{heroData.eyebrow}</p>
          <h1 className="hero__title">{heroData.headline}</h1>
          <p className="hero__subtitle">{heroData.subheadline}</p>
          <div className="hero__actions">
            <a href={heroData.primaryCTA.href} className="btn-primary">
              {heroData.primaryCTA.label}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href={heroData.secondaryCTA.href}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              {heroData.secondaryCTA.label}
            </a>
          </div>
          <p className="hero__credibility font-mono">
            {heroData.credibilityLine}
          </p>
        </div>

        {/* Circular Professional Portrait */}
        <div
          className="hero__portrait-container"
          aria-label="Solaiman Hridoy portrait"
        >
          {/* Subtle data-inspired orbital elements */}
          <div className="hero__orbit hero__orbit--outer" aria-hidden="true">
            <span className="hero__node hero__node--1"></span>
            <span className="hero__node hero__node--2"></span>
          </div>
          <div className="hero__orbit hero__orbit--inner" aria-hidden="true">
            <span className="hero__node hero__node--3"></span>
          </div>

          <div className="hero__portrait-frame">
            <img
              src="/img/solaiman-hridoy.webp"
              alt="Solaiman Hridoy, Technical Product Manager"
              className="hero__portrait-img"
              width="640"
              height="640"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 100px;
          padding-bottom: var(--space-3xl);
          position: relative;
          overflow: hidden;
        }

        .hero__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-3xl);
          position: relative;
          z-index: 1;
          width: 100%;
        }

        .hero__content {
          max-width: 620px;
          flex: 1 1 55%;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s var(--ease-out),
            transform 0.8s var(--ease-out);
        }

        .hero--visible .hero__content {
          opacity: 1;
          transform: translateY(0);
        }

        .hero__eyebrow {
          color: var(--accent-primary-light);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 3px;
          margin-bottom: var(--space-lg);
        }

        .hero__title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.04em;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
        }

        .hero__subtitle {
          font-size: clamp(1.05rem, 1.6vw, 1.18rem);
          color: var(--text-secondary);
          line-height: 1.75;
          margin-bottom: var(--space-2xl);
          max-width: 580px;
        }

        .hero__actions {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
          margin-bottom: var(--space-2xl);
        }

        .hero__credibility {
          font-size: 0.8rem;
          color: var(--text-muted);
          letter-spacing: 2px;
        }

        /* ── Portrait Treatment ── */
        .hero__portrait-container {
          position: relative;
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s var(--ease-out) 0.15s,
            transform 0.8s var(--ease-out) 0.15s;
        }

        .hero--visible .hero__portrait-container {
          opacity: 1;
          transform: translateY(0);
        }

        .hero__portrait-frame {
          position: relative;
          width: clamp(340px, 27vw, 420px);
          height: clamp(340px, 27vw, 420px);
          border-radius: 50%;
          overflow: hidden;
          border: 1.5px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.6),
            0 0 0 1px rgba(255, 255, 255, 0.05);
          background: var(--bg-surface);
          z-index: 2;
          aspect-ratio: 1 / 1;
          flex-shrink: 0;
        }

        .hero__portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          display: block;
          border-radius: 50%;
          user-select: none;
          -webkit-user-drag: none;
        }

        /* ── Subtle Data-Inspired Backdrop ── */
        .hero__orbit {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
        }

        .hero__orbit--outer {
          width: calc(100% + 56px);
          height: calc(100% + 56px);
          border: 1px dashed rgba(255, 255, 255, 0.07);
        }

        .hero__orbit--inner {
          width: calc(100% + 24px);
          height: calc(100% + 24px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }

        .hero__node {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent-primary-light);
          opacity: 0.4;
          box-shadow: 0 0 6px var(--accent-primary-glow);
        }

        .hero__node--1 {
          top: 15%;
          right: 3%;
        }

        .hero__node--2 {
          bottom: 18%;
          left: 5%;
          background: var(--accent-secondary);
          opacity: 0.35;
        }

        .hero__node--3 {
          top: 75%;
          right: 8%;
          width: 4px;
          height: 4px;
          background: var(--accent-warm);
          opacity: 0.4;
        }

        /* Ambient Glow */
        .hero::before {
          content: '';
          position: absolute;
          top: -15%;
          right: -10%;
          width: 550px;
          height: 550px;
          background: radial-gradient(
            circle,
            var(--accent-primary-glow) 0%,
            transparent 70%
          );
          filter: blur(90px);
          z-index: 0;
          pointer-events: none;
        }

        .hero::after {
          content: '';
          position: absolute;
          bottom: -10%;
          left: -10%;
          width: 380px;
          height: 380px;
          background: radial-gradient(
            circle,
            var(--accent-secondary-glow) 0%,
            transparent 70%
          );
          filter: blur(90px);
          z-index: 0;
          pointer-events: none;
        }

        /* ── Responsive Adaptations ── */
        @media (max-width: 1023px) {
          .hero {
            padding-top: 110px;
            padding-bottom: var(--space-2xl);
            min-height: auto;
          }

          .hero__inner {
            flex-direction: column;
            text-align: left;
            gap: var(--space-2xl);
          }

          .hero__content {
            max-width: 100%;
            flex: 1 1 auto;
          }

          .hero__portrait-container {
            align-self: center;
            margin-top: var(--space-md);
          }

          .hero__portrait-frame {
            width: clamp(240px, 60vw, 290px);
            height: clamp(240px, 60vw, 290px);
          }

          .hero__orbit--outer {
            width: calc(100% + 40px);
            height: calc(100% + 40px);
          }

          .hero__orbit--inner {
            width: calc(100% + 18px);
            height: calc(100% + 18px);
          }
        }

        @media (max-width: 480px) {
          .hero__actions {
            flex-direction: column;
          }

          .hero__actions :global(.btn-primary),
          .hero__actions :global(.btn-secondary) {
            width: 100%;
            justify-content: center;
          }

          .hero__portrait-frame {
            width: 240px;
            height: 240px;
          }
        }
      `}</style>
    </section>
  );
}
