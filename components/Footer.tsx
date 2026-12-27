import { greetings, socialLinks } from '../portfolio';

const LINKS = [
  { label: 'LinkedIn', href: socialLinks.linkedin },
  { label: 'GitHub', href: socialLinks.github },
  { label: 'Twitter', href: socialLinks.twitter },
];

export default function Footer() {
  return (
    <footer>
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {greetings.name}
        </p>
        <ul>
          {LINKS.filter((link) => link.href).map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#hero">Back to top</a>
          </li>
        </ul>
      </div>

      <style jsx>{`
        footer {
          background: var(--ink);
          color: #fff;
        }
        .footer__inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 4px 32px;
          padding-block: 16px 24px;
        }
        ul {
          display: flex;
          flex-wrap: wrap;
          gap: 0 20px;
        }
        a {
          display: block;
          padding-block: 10px;
        }
        a:focus-visible {
          outline-color: #fff;
        }
      `}</style>
    </footer>
  );
}
