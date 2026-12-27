import { greetings, navItems } from '../portfolio';

export default function Navbar() {
  return (
    <header className="nav">
      <nav className="container nav__inner" aria-label="Main">
        <a href="#hero" className="nav__name" aria-label={greetings.name}>
          <span className="nav__full">{greetings.name}</span>
          <span className="nav__short">SH</span>
        </a>
        <ul className="nav__links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <style jsx>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 10;
          background: var(--on);
        }
        .nav__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .nav__links {
          display: flex;
          gap: clamp(12px, 4vw, 32px);
        }
        .nav a {
          display: block;
          padding-block: 14px;
          text-decoration: none;
          font-weight: 550;
        }
        .nav a:hover {
          text-decoration: underline;
        }
        .nav .nav__name {
          font-weight: 800;
        }
        .nav__full {
          display: none;
        }
        @media (max-width: 599px) {
          .nav__links {
            font-size: 1rem;
            font-stretch: 90%;
          }
        }
        @media (min-width: 600px) {
          .nav__full {
            display: inline;
          }
          .nav__short {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
