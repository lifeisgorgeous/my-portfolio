import React, { useEffect, useRef, useState } from 'react';
import { impactMetrics } from '../portfolio';

function AnimatedNumber({ value, suffix }: { value: string; suffix?: string }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numericValue = parseInt(value, 10);

          if (isNaN(numericValue)) {
            // Non-numeric values like "Millions"
            setDisplay(value);
            return;
          }

          const duration = 1500;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * numericValue);
            setDisplay(String(current));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="impact__value font-mono">
      {display}
      {suffix || ''}
    </span>
  );
}

export default function ImpactMetrics() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="impact reveal" ref={sectionRef}>
      <div className="container">
        <p className="impact__label section-label">Impact at a Glance</p>
        <div className="impact__grid">
          {impactMetrics.map((metric, i) => (
            <div className="impact__item" key={i}>
              <AnimatedNumber value={metric.value} suffix={metric.suffix} />
              <span className="impact__desc">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .impact {
          padding: var(--space-3xl) 0;
          border-top: 1px solid var(--border-subtle);
          border-bottom: 1px solid var(--border-subtle);
          background: var(--bg-surface);
        }

        .impact__label {
          text-align: center;
        }

        .impact__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-2xl) var(--space-xl);
          max-width: 900px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .impact__grid {
            grid-template-columns: repeat(4, 1fr);
            text-align: center;
          }
        }

        .impact__item {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .impact__item :global(.impact__value) {
          font-size: clamp(2.25rem, 5vw, 3.25rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1;
          background: linear-gradient(
            135deg,
            var(--accent-warm) 0%,
            #f97316 100%
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .impact__desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
          max-width: 200px;
        }

        @media (min-width: 768px) {
          .impact__desc {
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
