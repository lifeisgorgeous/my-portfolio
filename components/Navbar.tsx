import React, { useState, useEffect } from 'react';
import { navItems, socialLinks } from '../portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => item.href.replace('#', ''));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar__inner container">
          <a
            href="#hero"
            className="navbar__logo font-mono"
            onClick={(e) => handleNavClick(e, '#hero')}
          >
            SH<span className="navbar__logo-dot">.</span>
          </a>

          <div className="navbar__links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`navbar__link ${
                  activeSection === item.href.replace('#', '')
                    ? 'navbar__link--active'
                    : ''
                }`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="navbar__cta btn-ghost"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Let's Connect
          </a>

          <button
            className={`navbar__hamburger ${
              mobileOpen ? 'navbar__hamburger--open' : ''
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`mobile-nav ${mobileOpen ? 'mobile-nav--open' : ''}`}>
        <div className="mobile-nav__content">
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav__link"
              onClick={(e) => handleNavClick(e, item.href)}
              style={{ transitionDelay: mobileOpen ? `${i * 0.05}s` : '0s' }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary"
            style={{ marginTop: '2rem' }}
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Let's Connect
          </a>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 20px 0;
          transition: all var(--transition-default);
        }

        .navbar--scrolled {
          padding: 12px 0;
          background: rgba(9, 9, 11, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-subtle);
        }

        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar__logo {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.5px;
        }

        .navbar__logo:hover {
          color: var(--text-primary);
        }

        .navbar__logo-dot {
          color: var(--accent-primary-light);
        }

        .navbar__links {
          display: none;
          align-items: center;
          gap: var(--space-xl);
        }

        @media (min-width: 1024px) {
          .navbar__links {
            display: flex;
          }
        }

        .navbar__link {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
          position: relative;
        }

        .navbar__link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1.5px;
          background: var(--accent-primary-light);
          transition: width var(--transition-default);
        }

        .navbar__link:hover,
        .navbar__link--active {
          color: var(--text-primary);
        }

        .navbar__link--active::after {
          width: 100%;
        }

        .navbar__cta {
          display: none;
        }

        @media (min-width: 1024px) {
          .navbar__cta {
            display: inline-flex;
          }
        }

        .navbar__hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          z-index: 1001;
        }

        @media (min-width: 1024px) {
          .navbar__hamburger {
            display: none;
          }
        }

        .navbar__hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-primary);
          transition: all var(--transition-default);
          transform-origin: center;
        }

        .navbar__hamburger--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .navbar__hamburger--open span:nth-child(2) {
          opacity: 0;
        }

        .navbar__hamburger--open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        .mobile-nav {
          position: fixed;
          inset: 0;
          z-index: 999;
          background: rgba(9, 9, 11, 0.98);
          backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--transition-default);
        }

        .mobile-nav--open {
          opacity: 1;
          pointer-events: all;
        }

        .mobile-nav__content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-lg);
        }

        .mobile-nav__link {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-secondary);
          transition: all var(--transition-default);
          opacity: 0;
          transform: translateY(10px);
        }

        .mobile-nav--open .mobile-nav__link {
          opacity: 1;
          transform: translateY(0);
        }

        .mobile-nav__link:hover {
          color: var(--text-primary);
        }
      `}</style>
    </>
  );
}
