import React, { useEffect, useRef } from 'react';
import { personalitySection } from '../portfolio';

export default function Personality() {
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
    <section className="personality section reveal" ref={sectionRef}>
      <div className="container">
        <div className="personality__inner">
          <h3 className="personality__title">{personalitySection.title}</h3>
          <p className="personality__text">{personalitySection.text}</p>
        </div>
      </div>

      <style jsx>{`
        .personality {
          background: var(--bg-deep);
          padding: var(--space-3xl) 0;
        }

        .personality__inner {
          max-width: 600px;
          text-align: center;
          margin: 0 auto;
        }

        .personality__title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--space-md);
          font-style: italic;
        }

        .personality__text {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.7;
        }
      `}</style>
    </section>
  );
}
