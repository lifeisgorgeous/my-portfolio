import React, { useState, useEffect, useRef } from 'react';
import { caseStudies } from '../portfolio';

export default function CaseStudies() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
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

  return (
    <section
      id="case-studies"
      className="cases section reveal"
      ref={sectionRef}
    >
      <div className="container">
        <span className="section-label">Selected Work</span>
        <h2 className="section-title">
          Problems I've helped turn into systems.
        </h2>
        <p className="section-subtitle">
          A few problems I've helped turn into systems, products and measurable
          outcomes.
        </p>

        <div className="cases__grid">
          {caseStudies.map((cs) => (
            <article
              className={`cases__card ${
                expandedId === cs.id ? 'cases__card--expanded' : ''
              }`}
              key={cs.id}
            >
              <button
                className="cases__card-header"
                onClick={() =>
                  setExpandedId(expandedId === cs.id ? null : cs.id)
                }
                aria-expanded={expandedId === cs.id}
              >
                <div className="cases__card-top">
                  <span className="cases__number font-mono">{cs.number}</span>
                  <span className="cases__category font-mono">
                    {cs.category}
                  </span>
                </div>
                <h3 className="cases__title">{cs.title}</h3>
                <p className="cases__problem-preview">
                  {cs.problem.substring(0, 120)}...
                </p>
                {cs.impactMetric && (
                  <div className="cases__impact-badge">
                    <span className="cases__impact-value font-mono">
                      {cs.impactMetric.value}
                    </span>
                    <span className="cases__impact-label">
                      {cs.impactMetric.label}
                    </span>
                  </div>
                )}
                <span className="cases__expand font-mono">
                  {expandedId === cs.id ? '− Close' : '+ Read Case Study'}
                </span>
              </button>

              <div
                className={`cases__detail ${
                  expandedId === cs.id ? 'cases__detail--open' : ''
                }`}
              >
                <div className="cases__detail-inner">
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">The Problem</h4>
                    <p>{cs.problem}</p>
                  </div>
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">Context</h4>
                    <p>{cs.context}</p>
                  </div>
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">My Role</h4>
                    <p>{cs.role}</p>
                  </div>
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">Approach</h4>
                    <ol className="cases__approach">
                      {cs.approach.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">
                      Tools & Technology
                    </h4>
                    <div className="cases__tools">
                      {cs.tools.map((tool, i) => (
                        <span key={i} className="cases__tool font-mono">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">Outcome</h4>
                    <p className="cases__outcome">{cs.outcome}</p>
                  </div>
                  <div className="cases__detail-section">
                    <h4 className="cases__detail-heading">What I Learned</h4>
                    <ul className="cases__lessons">
                      {cs.lessons.map((lesson, i) => (
                        <li key={i}>{lesson}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .cases {
          background: var(--bg-surface);
        }

        .cases__grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          margin-top: var(--space-2xl);
        }

        .cases__card {
          background: var(--bg-deep);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: all var(--transition-default);
        }

        .cases__card:hover {
          border-color: var(--border-default);
        }

        .cases__card--expanded {
          border-color: var(--border-accent);
        }

        .cases__card-header {
          width: 100%;
          background: none;
          border: none;
          padding: var(--space-xl);
          text-align: left;
          cursor: pointer;
          color: var(--text-primary);
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .cases__card-top {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-xs);
        }

        .cases__number {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-primary-light);
          letter-spacing: 1px;
        }

        .cases__category {
          font-size: 0.7rem;
          color: var(--text-muted);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .cases__title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0;
        }

        .cases__problem-preview {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .cases__impact-badge {
          display: inline-flex;
          align-items: baseline;
          gap: var(--space-sm);
          margin-top: var(--space-xs);
        }

        .cases__impact-value {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent-warm);
        }

        .cases__impact-label {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .cases__expand {
          font-size: 0.8rem;
          color: var(--accent-primary-light);
          letter-spacing: 0.5px;
          margin-top: var(--space-sm);
          transition: color var(--transition-fast);
        }

        .cases__card-header:hover .cases__expand {
          color: var(--accent-primary);
        }

        /* Detail expansion */
        .cases__detail {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s var(--ease-out);
        }

        .cases__detail--open {
          max-height: 2000px;
        }

        .cases__detail-inner {
          padding: 0 var(--space-xl) var(--space-xl);
          border-top: 1px solid var(--border-subtle);
          padding-top: var(--space-xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .cases__detail-heading {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--accent-primary-light);
          font-family: var(--font-mono);
          margin-bottom: var(--space-sm);
        }

        .cases__detail-section p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .cases__approach {
          list-style: none;
          counter-reset: approach;
        }

        .cases__approach li {
          counter-increment: approach;
          position: relative;
          padding-left: var(--space-xl);
          margin-bottom: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .cases__approach li::before {
          content: counter(approach) '.';
          position: absolute;
          left: 0;
          color: var(--accent-primary-light);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.8rem;
        }

        .cases__tools {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }

        .cases__tool {
          font-size: 0.75rem;
          padding: 4px 12px;
          background: var(--bg-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-secondary);
        }

        .cases__outcome {
          font-weight: 500;
          color: var(--text-primary) !important;
        }

        .cases__lessons {
          list-style: none;
        }

        .cases__lessons li {
          position: relative;
          padding-left: var(--space-lg);
          margin-bottom: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.6;
          font-style: italic;
        }

        .cases__lessons li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--accent-secondary);
        }
      `}</style>
    </section>
  );
}
