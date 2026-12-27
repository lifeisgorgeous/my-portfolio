import React, { useState, useEffect, useRef } from 'react';
import { experience } from '../portfolio';

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const featuredRole = experience.find((e) => e.isFeatured);
  const otherRoles = experience.filter((e) => !e.isFeatured);

  return (
    <section id="experience" className="exp section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">Experience</span>
        <h2 className="section-title">Where I've made impact.</h2>

        {/* Featured Role */}
        {featuredRole && (
          <div className="exp__featured">
            <div className="exp__featured-badge font-mono">Current Role</div>
            <div className="exp__featured-header">
              <div>
                <h3 className="exp__featured-role">{featuredRole.role}</h3>
                <p className="exp__featured-company">{featuredRole.company}</p>
              </div>
              <span className="exp__date font-mono">{featuredRole.date}</span>
            </div>
            <ul className="exp__bullets">
              {featuredRole.descBullets?.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
            <div className="exp__skills font-mono">{featuredRole.desc}</div>
          </div>
        )}

        {/* Other Roles */}
        <div className="exp__timeline">
          {otherRoles.map((role, index) => (
            <div className="exp__role" key={index}>
              <button
                className="exp__role-header"
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                aria-expanded={expandedIndex === index}
              >
                <div className="exp__role-info">
                  <div className="exp__role-dot"></div>
                  <div>
                    <h4 className="exp__role-title">{role.role}</h4>
                    <p className="exp__role-company">{role.company}</p>
                  </div>
                </div>
                <div className="exp__role-meta">
                  <span className="exp__date font-mono">{role.date}</span>
                  <svg
                    className={`exp__chevron ${
                      expandedIndex === index ? 'exp__chevron--open' : ''
                    }`}
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M5 8l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`exp__role-detail ${
                  expandedIndex === index ? 'exp__role-detail--open' : ''
                }`}
              >
                {role.descBullets && role.descBullets.length > 0 && (
                  <ul className="exp__bullets exp__bullets--compact">
                    {role.descBullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                )}
                <div className="exp__skills font-mono">{role.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .exp {
          background: var(--bg-deep);
        }

        /* Featured Role */
        .exp__featured {
          background: var(--bg-surface);
          border: 1px solid var(--border-default);
          border-radius: var(--radius-lg);
          padding: var(--space-2xl);
          margin-top: var(--space-2xl);
          margin-bottom: var(--space-2xl);
          position: relative;
        }

        .exp__featured::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(
            90deg,
            var(--accent-primary),
            var(--accent-secondary)
          );
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        }

        .exp__featured-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--accent-primary-light);
          text-transform: uppercase;
          letter-spacing: 2px;
          padding: 4px 12px;
          background: var(--accent-primary-glow);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-lg);
        }

        .exp__featured-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
        }

        .exp__featured-role {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .exp__featured-company {
          font-size: 1.05rem;
          color: var(--accent-secondary);
          font-weight: 600;
        }

        .exp__date {
          font-size: 0.8rem;
          color: var(--text-muted);
          background: var(--bg-elevated);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }

        .exp__bullets {
          list-style: none;
          margin-bottom: var(--space-lg);
        }

        .exp__bullets li {
          position: relative;
          padding-left: var(--space-lg);
          margin-bottom: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.7;
        }

        .exp__bullets li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--accent-primary-light);
          font-family: var(--font-mono);
          font-size: 0.85rem;
        }

        .exp__bullets--compact li {
          font-size: 0.9rem;
        }

        .exp__skills {
          font-size: 0.8rem;
          color: var(--text-muted);
          padding-top: var(--space-md);
          border-top: 1px solid var(--border-subtle);
          line-height: 1.6;
        }

        /* Other Roles */
        .exp__timeline {
          display: flex;
          flex-direction: column;
          border-left: 1px solid var(--border-subtle);
          margin-left: var(--space-md);
          padding-left: var(--space-xl);
        }

        .exp__role {
          margin-bottom: var(--space-md);
        }

        .exp__role-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          background: none;
          border: 1px solid transparent;
          border-radius: var(--radius-md);
          padding: var(--space-md) var(--space-lg);
          cursor: pointer;
          transition: all var(--transition-default);
          text-align: left;
          color: var(--text-primary);
        }

        .exp__role-header:hover {
          background: var(--bg-surface);
          border-color: var(--border-subtle);
        }

        .exp__role-info {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .exp__role-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--bg-hover);
          border: 2px solid var(--text-muted);
          flex-shrink: 0;
          position: relative;
          left: calc(-1 * var(--space-xl) - var(--space-md) - 4px);
          margin-right: calc(-1 * var(--space-md) - 8px);
        }

        .exp__role-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 2px;
        }

        .exp__role-company {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .exp__role-meta {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          flex-shrink: 0;
        }

        .exp__chevron {
          color: var(--text-muted);
          transition: transform var(--transition-default);
        }

        .exp__chevron--open {
          transform: rotate(180deg);
        }

        .exp__role-detail {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s var(--ease-out);
          padding-left: var(--space-2xl);
        }

        .exp__role-detail--open {
          max-height: 600px;
          padding-top: var(--space-md);
        }

        @media (max-width: 768px) {
          .exp__role-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-sm);
          }
          .exp__role-meta {
            padding-left: calc(var(--space-md) + 8px);
          }
          .exp__timeline {
            margin-left: var(--space-sm);
            padding-left: var(--space-lg);
          }
        }
      `}</style>
    </section>
  );
}
