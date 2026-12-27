import React, { useEffect, useRef } from 'react';
import { contactData } from '../portfolio';

export default function ContactCTA() {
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

  const icons = {
    email: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
        <path d="M22 7l-10 7L2 7"></path>
      </svg>
    ),
    linkedin: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    ),
    github: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
      </svg>
    ),
  };

  return (
    <section id="contact" className="contact section reveal" ref={sectionRef}>
      <div className="container">
        <div className="contact__inner">
          <span className="section-label" style={{ textAlign: 'center' }}>
            Get in Touch
          </span>
          <h2 className="contact__headline">{contactData.headline}</h2>
          <p className="contact__supporting">{contactData.supporting}</p>
          <div className="contact__actions">
            {contactData.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target={link.icon === 'email' ? undefined : '_blank'}
                rel={link.icon === 'email' ? undefined : 'noreferrer'}
                className={`${i === 0 ? 'btn-primary' : 'btn-secondary'}`}
              >
                {icons[link.icon]}
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact {
          background: var(--bg-surface);
          border-top: 1px solid var(--border-subtle);
        }

        .contact__inner {
          max-width: 650px;
          margin: 0 auto;
          text-align: center;
        }

        .contact__headline {
          font-size: clamp(2rem, 4.5vw, 3rem);
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
          letter-spacing: -0.03em;
        }

        .contact__supporting {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: var(--space-2xl);
        }

        .contact__actions {
          display: flex;
          gap: var(--space-md);
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 480px) {
          .contact__actions {
            flex-direction: column;
          }
          .contact__actions :global(.btn-primary),
          .contact__actions :global(.btn-secondary) {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
