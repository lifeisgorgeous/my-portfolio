import React from 'react';
import { certifications } from '../portfolio';

export default function Certifications() {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">Certifications</span>
          <span className="dot">.</span>
        </h2>

        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <div className="cert-card" key={index}>
              <div className="cert-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
              </div>
              <div className="cert-info">
                <h3 className="cert-name">{cert.name}</h3>
                <p className="cert-issuer font-mono">{cert.issuer}</p>
                <div className="cert-meta">
                  {cert.date && <span className="cert-date">{cert.date}</span>}
                  {cert.credentialId && (
                    <span className="cert-id font-mono">ID: {cert.credentialId}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .certifications-section {
          background-color: var(--bg-deep);
          position: relative;
        }

        .certifications-section::before {
          content: '';
          position: absolute;
          bottom: 0;
          right: 0;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, var(--neon-purple-glow) 0%, transparent 70%);
          z-index: 0;
          opacity: 0.3;
          filter: blur(80px);
        }

        .container {
          position: relative;
          z-index: 1;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          margin-bottom: 4rem;
        }

        .dot {
          color: var(--neon-purple);
        }

        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .cert-card {
          background: var(--bg-surface);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          transition: var(--transition-fast);
          position: relative;
          overflow: hidden;
        }

        .cert-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 3px;
          height: 100%;
          background: linear-gradient(to bottom, var(--neon-blue), var(--neon-purple));
          opacity: 0;
          transition: var(--transition-fast);
        }

        .cert-card:hover {
          transform: translateY(-3px);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
        }

        .cert-card:hover::before {
          opacity: 1;
        }

        .cert-icon {
          color: var(--neon-blue);
          flex-shrink: 0;
          padding-top: 2px;
        }

        .cert-name {
          font-size: 1.1rem;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
          line-height: 1.3;
        }

        .cert-issuer {
          color: var(--neon-purple);
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .cert-meta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .cert-date {
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .cert-id {
          color: var(--text-muted);
          font-size: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-sm);
        }

        @media (max-width: 640px) {
          .certs-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
