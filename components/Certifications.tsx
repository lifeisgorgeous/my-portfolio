import React, { useEffect, useRef } from 'react';
import { certifications } from '../portfolio';

export default function Certifications() {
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

  if (!certifications || certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      className="certs section reveal"
      ref={sectionRef}
    >
      <div className="container">
        <span className="section-label">Certifications</span>
        <h2 className="section-title">Continuous learning.</h2>

        <div className="certs__grid">
          {certifications.map((cert, index) => (
            <div className="certs__card" key={index}>
              <div className="certs__icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
              </div>
              <div className="certs__info">
                <h4 className="certs__name">{cert.name}</h4>
                <p className="certs__issuer font-mono">{cert.issuer}</p>
                <div className="certs__meta">
                  {cert.date && (
                    <span className="certs__date">{cert.date}</span>
                  )}
                  {cert.credentialId && (
                    <span className="certs__id font-mono">
                      ID: {cert.credentialId}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .certs {
          background: var(--bg-surface);
        }

        .certs__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--space-md);
          margin-top: var(--space-2xl);
        }

        .certs__card {
          display: flex;
          gap: var(--space-md);
          align-items: flex-start;
          padding: var(--space-lg);
          background: var(--bg-deep);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          transition: all var(--transition-default);
        }

        .certs__card:hover {
          border-color: var(--border-default);
          transform: translateY(-2px);
        }

        .certs__icon {
          color: var(--accent-primary-light);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .certs__name {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
          line-height: 1.3;
        }

        .certs__issuer {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-secondary);
          margin-bottom: var(--space-sm);
        }

        .certs__meta {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
          align-items: center;
        }

        .certs__date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .certs__id {
          font-size: 0.7rem;
          color: var(--text-subtle);
          background: var(--bg-elevated);
          padding: 2px 8px;
          border-radius: var(--radius-sm);
        }

        @media (max-width: 640px) {
          .certs__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
