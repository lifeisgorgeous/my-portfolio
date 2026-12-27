import React, { useEffect, useRef } from 'react';
import { exploringItems } from '../portfolio';

export default function CurrentlyExploring() {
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
    <section className="exploring section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">What's Next</span>
        <h2 className="section-title">Currently exploring.</h2>

        <div className="exploring__list">
          {exploringItems.map((item, i) => (
            <div className="exploring__item" key={i}>
              <span className="exploring__dot" aria-hidden="true"></span>
              <span className="exploring__label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .exploring {
          background: var(--bg-deep);
        }

        .exploring__list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          margin-top: var(--space-2xl);
        }

        .exploring__item {
          display: inline-flex;
          align-items: center;
          gap: var(--space-sm);
          padding: 10px 20px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          transition: all var(--transition-default);
        }

        .exploring__item:hover {
          border-color: var(--accent-primary);
          background: var(--accent-primary-glow);
          transform: translateY(-2px);
        }

        .exploring__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-primary-light);
          flex-shrink: 0;
        }

        .exploring__item:hover .exploring__dot {
          background: var(--accent-warm);
          box-shadow: 0 0 8px var(--accent-warm-glow);
        }

        .exploring__label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .exploring__item:hover .exploring__label {
          color: var(--text-primary);
        }
      `}</style>
    </section>
  );
}
