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
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href={heroData.secondaryCTA.href} target="_blank" rel="noreferrer" className="btn-secondary">
              {heroData.secondaryCTA.label}
            </a>
          </div>
          <p className="hero__credibility font-mono">{heroData.credibilityLine}</p>
        </div>

        {/* Decorative grid pattern */}
        <div className="hero__decoration" aria-hidden="true">
          <div className="hero__grid">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="hero__grid-dot" />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 80px;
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
        }

        .hero__content {
          max-width: 720px;
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s var(--ease-out);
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
          font-size: clamp(2.75rem, 6vw, 4.25rem);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.04em;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
        }

        .hero__subtitle {
          font-size: clamp(1.05rem, 1.8vw, 1.2rem);
          color: var(--text-secondary);
          line-height: 1.75;
          margin-bottom: var(--space-2xl);
          max-width: 600px;
        }

        .hero__actions {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
          margin-bottom: var(--space-3xl);
        }

        .hero__credibility {
          font-size: 0.8rem;
          color: var(--text-muted);
          letter-spacing: 2px;
        }

        .hero__decoration {
          display: none;
        }

        @media (min-width: 1024px) {
          .hero__decoration {
            display: block;
            position: relative;
          }
        }

        .hero__grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 24px;
          opacity: 0;
          transition: opacity 1.2s var(--ease-out) 0.4s;
        }

        .hero--visible .hero__grid {
          opacity: 1;
        }

        .hero__grid-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--accent-primary);
          opacity: 0.15;
          transition: opacity 0.3s;
        }

        .hero__grid-dot:nth-child(3n) {
          opacity: 0.3;
        }

        .hero__grid-dot:nth-child(7n) {
          background: var(--accent-secondary);
          opacity: 0.25;
        }

        /* Subtle ambient glow */
        .hero::before {
          content: '';
          position: absolute;
          top: -20%;
          right: -15%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--accent-primary-glow) 0%, transparent 70%);
          filter: blur(80px);
          z-index: 0;
          pointer-events: none;
        }

        .hero::after {
          content: '';
          position: absolute;
          bottom: -10%;
          left: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, var(--accent-secondary-glow) 0%, transparent 70%);
          filter: blur(80px);
          z-index: 0;
          pointer-events: none;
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
        }
      `}</style>
    </section>
  );
}
