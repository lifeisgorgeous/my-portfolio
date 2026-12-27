import React, { useEffect, useRef } from 'react';
import { skillGroups } from '../portfolio';

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">Capabilities</span>
        <h2 className="section-title">What I bring to the table.</h2>

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <div className="skills__group" key={i}>
              <h3 className="skills__group-title font-mono">
                {group.category}
              </h3>
              <div className="skills__chips">
                {group.skills.map((skill, j) => (
                  <span className="skills__chip" key={j}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .skills {
          background: var(--bg-deep);
        }

        .skills__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-xl);
          margin-top: var(--space-2xl);
        }

        @media (min-width: 768px) {
          .skills__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .skills__group {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          transition: all var(--transition-default);
        }

        .skills__group:hover {
          border-color: var(--border-default);
        }

        .skills__group-title {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: var(--accent-primary-light);
          margin-bottom: var(--space-lg);
          padding-bottom: var(--space-md);
          border-bottom: 1px solid var(--border-subtle);
        }

        .skills__chips {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }

        .skills__chip {
          font-size: 0.825rem;
          font-weight: 500;
          padding: 6px 14px;
          background: var(--bg-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-secondary);
          transition: all var(--transition-default);
        }

        .skills__chip:hover {
          border-color: var(--accent-primary);
          color: var(--text-primary);
          background: var(--accent-primary-glow);
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  );
}
