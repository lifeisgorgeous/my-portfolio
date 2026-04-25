import React from 'react';
import { greetings } from '../portfolio';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content animate-fade-in">
          <p className="hero-greeting font-mono">Hello, I'm {greetings.name}</p>
          <h1 className="hero-title">
            <span className="text-gradient">Data Analytics</span> & <br />
            Technical Product Management.
          </h1>
          <p className="hero-subtitle">
            Aligned and led tough tasks towards a better conclusion, helped decision making.
          </p>
          <div className="hero-actions">
            <a href="#experience" className="btn-primary">View My Impact</a>
            {greetings.resumeLink && (
              <a href={greetings.resumeLink} target="_blank" rel="noreferrer" className="btn-secondary">
                View Resume
              </a>
            )}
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
          font-size: clamp(1.2rem, 2vw, 1.5rem);
          color: var(--text-secondary);
          margin-bottom: 3rem;
          max-width: 600px;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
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
      `}</style>
    </section>
  );
}
