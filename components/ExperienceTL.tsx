import React from 'react';
import { experience } from '../portfolio';

export default function ExperienceTL() {
  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">Experience</span> 
          <span className="dot">.</span>
        </h2>
        
        <div className="timeline">
          {experience.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="header-left">
                    <h3 className="role">{exp.role}</h3>
                    <p className="company">{exp.company}</p>
                  </div>
                  <div className="header-right">
                    <span className="date font-mono">{exp.date}</span>
                  </div>
                </div>

                <ul className="bullets">
                  {exp.descBullets && exp.descBullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>

                {exp.desc && (
                  <div className="tech-stack font-mono">
                    <strong>Skills:</strong> {exp.desc.replace('Skills: ', '')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience-section {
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

        .timeline {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, var(--neon-blue), var(--neon-purple));
          opacity: 0.3;
        }

        .timeline-item {
          position: relative;
          padding-left: 3rem;
          margin-bottom: 4rem;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        .timeline-dot {
          position: absolute;
          left: -4px;
          top: 8px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--bg-deep);
          border: 2px solid var(--neon-blue);
          box-shadow: 0 0 10px var(--neon-blue-glow);
        }

        .timeline-content {
          background: var(--bg-surface-light);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-lg);
          padding: 2rem;
          transition: var(--transition-fast);
        }

        .timeline-content:hover {
          border-color: rgba(255, 255, 255, 0.1);
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .role {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .company {
          font-size: 1.1rem;
          color: var(--neon-purple);
          font-weight: 600;
        }

        .date {
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.05);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
        }

        .bullets {
          list-style: none;
          padding: 0;
          margin-bottom: 1.5rem;
        }

        .bullets li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .bullets li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--neon-blue);
          font-family: var(--font-mono);
        }

        .tech-stack {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.6;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .tech-stack strong {
          color: var(--text-primary);
        }
        
        @media (max-width: 768px) {
          .timeline-header {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
}
