import React from 'react';
import { greetings, socialLinks } from '../portfolio';

export default function ModernFooter() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-personal">
            <h3 className="footer-title">Let's Build Something Meaningful</h3>
            <p className="footer-desc">
              I believe that great products are built at the intersection of data, empathy, and execution.
              If you're building something meaningful in the space of data, product, or digital media — or
              if you'd just like to exchange thoughts on data-driven product strategy, I'd love to connect.
            </p>
          </div>
          
          <div className="footer-connect">
            <h3 className="footer-title">Connect</h3>
            <div className="social-links">
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              )}
              {socialLinks.github && (
                <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
              )}
              {socialLinks.twitter && (
                <a href={socialLinks.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
              )}
              {socialLinks.url && (
                <a href={socialLinks.url} target="_blank" rel="noreferrer" aria-label="Website">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                </a>
              )}
            </div>
            <div style={{marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
              <a href="mailto:solaimanhridoy@gmail.com" className="contact-email">
                📩 solaimanhridoy@gmail.com
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom font-mono">
          <p>© {new Date().getFullYear()} {greetings.name}. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer-section {
          background-color: var(--bg-surface);
          padding: 60px 0 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          position: relative;
        }

        .footer-content {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .footer-personal {
          flex: 1;
          min-width: 300px;
          max-width: 500px;
        }

        .footer-connect {
          flex: 1;
          min-width: 300px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        @media (min-width: 768px) {
          .footer-connect {
            align-items: flex-end;
            text-align: right;
          }
        }

        .footer-title {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
          position: relative;
          display: inline-block;
        }

        .footer-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 40px;
          height: 2px;
          background: var(--neon-blue);
        }

        @media (min-width: 768px) {
          .footer-connect .footer-title::after {
            left: auto;
            right: 0;
          }
        }

        .footer-desc {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .social-links {
          display: flex;
          gap: 1.5rem;
        }

        .social-links a {
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .social-links a:hover {
          color: var(--neon-purple);
          transform: translateY(-3px);
        }

        .contact-email {
          color: var(--neon-blue);
          font-family: var(--font-mono);
          text-decoration: none;
          font-size: 1rem;
        }

        .contact-email:hover {
          text-decoration: underline;
        }

        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      `}</style>
    </footer>
  );
}
