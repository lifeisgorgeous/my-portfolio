import { contactData, personalitySection } from '../portfolio';

export default function ContactCTA() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">{contactData.headline}</h2>
        <p className="contact__text">{contactData.supporting}</p>
        <div className="contact__links">
          {contactData.links.map((link) => (
            <a
              key={link.href}
              className="button"
              href={link.href}
              {...(link.icon !== 'email' && {
                target: '_blank',
                rel: 'noreferrer',
              })}
            >
              {link.label}
            </a>
          ))}
        </div>
        <h3>{personalitySection.title}</h3>
        <p className="contact__text">{personalitySection.text}</p>
      </div>

      <style jsx>{`
        .contact {
          margin-top: var(--section);
          padding-block: var(--section) 56px;
          background: var(--ink);
          color: #fff;
        }
        .contact__text {
          max-width: 60ch;
        }
        .contact__links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin: 28px 0 56px;
        }
        .contact .button {
          border-color: #fff;
        }
        .contact .button:first-child {
          border-color: var(--on);
          background: var(--on);
          color: var(--ink);
        }
        .contact a:focus-visible {
          outline-color: #fff;
        }
        h3 {
          margin-bottom: 8px;
          font-size: 1.2rem;
        }
      `}</style>
    </section>
  );
}
