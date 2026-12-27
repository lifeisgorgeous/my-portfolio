import React, { useEffect, useRef } from 'react';
import { aboutData, journeyMilestones } from '../portfolio';

export default function About() {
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
    <section id="about" className="about section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">About</span>
        <h2 className="section-title">{aboutData.title}</h2>

        <div className="about__grid">
          <div className="about__narrative">
            {aboutData.narrative.map((para, i) => (
              <p key={i} className="about__para">
                {para}
              </p>
            ))}

            <div className="about__highlights">
              {aboutData.highlights.map((h, i) => (
                <div className="about__highlight" key={i}>
                  <span className="about__highlight-icon">{h.icon}</span>
                  <div>
                    <h4 className="about__highlight-title">{h.title}</h4>
                    <p className="about__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about__journey">
            <h3 className="about__journey-title font-mono">
              Professional Journey
            </h3>
            <div className="about__timeline">
              {journeyMilestones.map((milestone, i) => (
                <div
                  className={`about__milestone ${
                    milestone.isCurrent ? 'about__milestone--current' : ''
                  }`}
                  key={i}
                >
                  <div className="about__milestone-marker">
                    <span className="about__milestone-dot"></span>
                    {i < journeyMilestones.length - 1 && (
                      <span className="about__milestone-line"></span>
                    )}
                  </div>
                  <div className="about__milestone-content">
                    <span className="about__milestone-year font-mono">
                      {milestone.year}
                    </span>
                    <h4 className="about__milestone-title">
                      {milestone.title}
                    </h4>
                    <p className="about__milestone-desc">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about {
          background: var(--bg-deep);
        }

        .about__grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-3xl);
          margin-top: var(--space-2xl);
        }

        @media (min-width: 1024px) {
          .about__grid {
            grid-template-columns: 1.2fr 1fr;
          }
        }

        .about__narrative {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .about__para {
          color: var(--text-secondary);
          font-size: 1.05rem;
          line-height: 1.8;
        }

        .about__highlights {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          margin-top: var(--space-lg);
        }

        .about__highlight {
          display: flex;
          gap: var(--space-md);
          align-items: flex-start;
          padding: var(--space-md) var(--space-lg);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          transition: all var(--transition-default);
        }

        .about__highlight:hover {
          border-color: var(--border-default);
          transform: translateX(4px);
        }

        .about__highlight-icon {
          color: var(--accent-primary-light);
          font-size: 0.75rem;
          flex-shrink: 0;
          margin-top: 4px;
        }

        .about__highlight-title {
          color: var(--text-primary);
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .about__highlight-desc {
          color: var(--text-muted);
          font-size: 0.875rem;
          line-height: 1.5;
        }

        /* Journey Timeline */
        .about__journey {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
        }

        .about__journey-title {
          color: var(--accent-primary-light);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          margin-bottom: var(--space-xl);
          font-weight: 600;
        }

        .about__timeline {
          display: flex;
          flex-direction: column;
        }

        .about__milestone {
          display: flex;
          gap: var(--space-md);
          position: relative;
        }

        .about__milestone-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
          width: 20px;
        }

        .about__milestone-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--bg-hover);
          border: 2px solid var(--text-muted);
          flex-shrink: 0;
          z-index: 1;
          transition: all var(--transition-default);
        }

        .about__milestone--current .about__milestone-dot {
          background: var(--accent-primary);
          border-color: var(--accent-primary-light);
          box-shadow: 0 0 12px var(--accent-primary-glow);
        }

        .about__milestone-line {
          width: 1px;
          flex: 1;
          background: var(--border-default);
          min-height: 20px;
        }

        .about__milestone-content {
          padding-bottom: var(--space-xl);
        }

        .about__milestone:last-child .about__milestone-content {
          padding-bottom: 0;
        }

        .about__milestone-year {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-secondary);
          letter-spacing: 1px;
        }

        .about__milestone--current .about__milestone-year {
          color: var(--accent-primary-light);
        }

        .about__milestone-title {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-top: 4px;
          margin-bottom: 4px;
        }

        .about__milestone-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
}
