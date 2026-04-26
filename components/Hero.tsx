import React from 'react';
import { greetings } from '../portfolio';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content animate-fade-in">
          <p className="hero-greeting font-mono">Hello, I'm {greetings.name}</p>
          <h1 className="hero-title">
            <span className="text-gradient">Technical Product Manager</span> <br />
            & Data Analytics Leader.
          </h1>
          <p className="hero-subtitle">
            Building data-driven products at the intersection of analytics, empathy, and execution — impacting millions of users across OTT, MCN & Studio ecosystems.
          </p>
          <div className="hero-actions">
            <a href="#experience" className="btn-primary">View My Impact</a>
            {greetings.resumeLink && (
              <a href={greetings.resumeLink} target="_blank" rel="noreferrer" className="btn-secondary">
                View Resume
              </a>
            )}
            <a href="mailto:solaimanhridoy@gmail.com" className="btn-secondary">
              📩 Say Hello
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number font-mono">4+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number font-mono">M+</span>
              <span className="stat-label">Users Impacted</span>
            </div>
            <div className="stat">
              <span className="stat-number font-mono">50%</span>
              <span className="stat-label">Faster Decisions</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: -20%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--neon-purple-glow) 0%, transparent 70%);
          z-index: -1;
          filter: blur(60px);
        }

        .hero-section::after {
          content: '';
          position: absolute;
          bottom: -20%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, var(--neon-blue-glow) 0%, transparent 70%);
          z-index: -1;
          filter: blur(60px);
        }

        .hero-content {
          max-width: 800px;
        }

        .hero-greeting {
          color: var(--neon-blue);
          font-size: 1.1rem;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .hero-title {
          font-size: clamp(3rem, 6vw, 5.5rem);
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }

        .hero-subtitle {
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 650px;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          margin-bottom: 4rem;
        }

        .btn-primary, .btn-secondary {
          padding: 1rem 2rem;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-family: var(--font-mono);
          cursor: pointer;
          transition: var(--transition-fast);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-primary {
          background: var(--text-primary);
          color: var(--bg-deep);
        }

        .btn-primary:hover {
          background: var(--neon-blue);
          color: var(--bg-deep);
          transform: translateY(-2px);
          box-shadow: 0 10px 20px var(--neon-blue-glow);
        }

        .btn-secondary {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--text-primary);
        }

        .hero-stats {
          display: flex;
          gap: 3rem;
          flex-wrap: wrap;
        }

        .stat {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--neon-blue), var(--neon-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        @media (max-width: 480px) {
          .hero-stats {
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
