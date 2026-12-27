import React, { useEffect, useRef } from 'react';
import { processSteps } from '../portfolio';

export default function HowIWork() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="process section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">How I Work</span>
        <h2 className="section-title">From problem to product.</h2>

        <div className="process__grid">
          {processSteps.map((step, i) => (
            <div
              className="process__step"
              key={i}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="process__number font-mono">{step.number}</span>
              <h3 className="process__step-title">{step.title}</h3>
              <p className="process__step-desc">{step.description}</p>
              {i < processSteps.length - 1 && (
                <div className="process__connector" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .process {
          background: var(--bg-surface);
          border-top: 1px solid var(--border-subtle);
        }

        .process__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-lg);
          margin-top: var(--space-2xl);
        }

        @media (min-width: 768px) {
          .process__grid {
            grid-template-columns: repeat(5, 1fr);
            gap: 0;
          }
        }

        .process__step {
          position: relative;
          padding: var(--space-xl);
          text-align: center;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          transition: all var(--transition-default);
        }

        @media (min-width: 768px) {
          .process__step {
            border-radius: 0;
            border-right: none;
          }
          .process__step:first-child {
            border-radius: var(--radius-md) 0 0 var(--radius-md);
          }
          .process__step:last-child {
            border-radius: 0 var(--radius-md) var(--radius-md) 0;
            border-right: 1px solid var(--border-subtle);
          }
        }

        .process__step:hover {
          background: var(--bg-elevated);
          border-color: var(--border-default);
        }

        .process__number {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-primary-light);
          letter-spacing: 2px;
          margin-bottom: var(--space-sm);
        }

        .process__step-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-sm);
        }

        .process__step-desc {
          font-size: 0.825rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .process__connector {
          display: none;
        }

        @media (min-width: 768px) {
          .process__connector {
            display: flex;
            position: absolute;
            right: -12px;
            top: 50%;
            transform: translateY(-50%);
            z-index: 2;
            color: var(--text-subtle);
            background: var(--bg-surface);
            width: 24px;
            height: 24px;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
