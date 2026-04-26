import React from 'react';
import { greetings } from '../portfolio';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">About Me</span>
          <span className="dot">.</span>
        </h2>

        <div className="about-grid">
          <div className="about-content">
            <p className="about-text">
              {greetings.description}
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎯</div>
                <div>
                  <h4 className="highlight-title">Product & Data</h4>
                  <p className="highlight-desc">Bridging the gap between data insights and product decisions for millions of users</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <div>
                  <h4 className="highlight-title">Impact-Driven</h4>
                  <p className="highlight-desc">Optimizing platform features across OTT, MCN & Studio ecosystems at Bongo</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🤝</div>
                <div>
                  <h4 className="highlight-title">Cross-functional Leader</h4>
                  <p className="highlight-desc">Aligning engineering, content, and business teams around data-driven strategy</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-journey">
            <h3 className="journey-title font-mono">My Journey</h3>
            <div className="journey-steps">
              <div className="journey-step">
                <span className="journey-year font-mono">2021</span>
                <span className="journey-label">CS Graduate & Full Stack Dev</span>
              </div>
              <div className="journey-step">
                <span className="journey-year font-mono">2022</span>
                <span className="journey-label">Analytics Executive at Bongo</span>
              </div>
              <div className="journey-step">
                <span className="journey-year font-mono">2023</span>
                <span className="journey-label">Senior Analytics Executive</span>
              </div>
              <div className="journey-step active">
                <span className="journey-year font-mono">2025</span>
                <span className="journey-label">Technical Product Manager</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          background-color: var(--bg-surface);
          position: relative;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          margin-bottom: 4rem;
        }

        .dot {
          color: var(--neon-blue);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
        }

        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 3fr 2fr;
          }
        }

        .about-text {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 3rem;
        }

        .about-highlights {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .highlight-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding: 1.25rem;
          background: var(--bg-surface-light);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: var(--transition-fast);
        }

        .highlight-item:hover {
          border-color: rgba(255, 255, 255, 0.1);
          transform: translateX(5px);
        }

        .highlight-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .highlight-title {
          color: var(--text-primary);
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .highlight-desc {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .about-journey {
          background: var(--bg-surface-light);
          border-radius: var(--radius-lg);
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.05);
          height: fit-content;
        }

        .journey-title {
          color: var(--neon-blue);
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 2rem;
        }

        .journey-steps {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .journey-step {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          transition: var(--transition-fast);
          border-left: 2px solid rgba(255, 255, 255, 0.1);
        }

        .journey-step:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .journey-step.active {
          border-left-color: var(--neon-blue);
          background: rgba(0, 240, 255, 0.05);
        }

        .journey-year {
          color: var(--neon-purple);
          font-weight: 700;
          font-size: 0.9rem;
          min-width: 45px;
        }

        .journey-step.active .journey-year {
          color: var(--neon-blue);
        }

        .journey-label {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .journey-step.active .journey-label {
          color: var(--text-primary);
          font-weight: 600;
        }
      `}</style>
    </section>
  );
}
