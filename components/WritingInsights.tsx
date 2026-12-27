import React, { useEffect, useRef } from 'react';
import { writingCategories } from '../portfolio';

export default function WritingInsights() {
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
    <section className="writing section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">Writing & Insights</span>
        <h2 className="section-title">
          Notes from the intersection of Product, Data & AI.
        </h2>
        <p className="section-subtitle">
          Thoughts on product management, data analytics, and building at the
          intersection of technology and business. Coming soon.
        </p>

        <div className="writing__categories">
          {writingCategories.map((cat, i) => (
            <span className="writing__category font-mono" key={i}>
              {cat.label}
            </span>
          ))}
        </div>

        <div className="writing__placeholder">
          <div className="writing__placeholder-icon">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
            </svg>
          </div>
          <p className="writing__placeholder-text">
            Articles and insights are on the way.
            <br />
            Stay tuned.
          </p>
        </div>
      </div>

      <style jsx>{`
        .writing {
          background: var(--bg-surface);
        }

        .writing__categories {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
          margin-top: var(--space-xl);
          margin-bottom: var(--space-2xl);
        }

        .writing__category {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 6px 14px;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .writing__placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--space-3xl) var(--space-xl);
          background: var(--bg-deep);
          border: 1px dashed var(--border-subtle);
          border-radius: var(--radius-lg);
          text-align: center;
        }

        .writing__placeholder-icon {
          color: var(--text-subtle);
          margin-bottom: var(--space-md);
        }

        .writing__placeholder-text {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
