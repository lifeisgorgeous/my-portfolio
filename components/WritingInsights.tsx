import React, { useEffect, useRef } from 'react';
import { articles, writingCategories } from '../portfolio';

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

  if (articles.length === 0) return null;

  return (
    <section className="writing section reveal" ref={sectionRef}>
      <div className="container">
        <span className="section-label">Writing & Insights</span>
        <h2 className="section-title">
          Notes from the intersection of Product, Data & AI.
        </h2>
        <p className="section-subtitle">
          Thoughts on product management, data analytics, and building at the
          intersection of technology and business.
        </p>

        <div className="writing__categories">
          {writingCategories.map((cat, i) => (
            <span className="writing__category font-mono" key={i}>
              {cat.label}
            </span>
          ))}
        </div>

        <ul className="writing__articles">
          {articles.map((article) => (
            <li key={article.href}>
              <a href={article.href}>{article.title}</a>
              {article.date && <span> {article.date}</span>}
            </li>
          ))}
        </ul>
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

        .writing__articles {
          margin-top: var(--space-xl);
          list-style: none;
        }
      `}</style>
    </section>
  );
}
