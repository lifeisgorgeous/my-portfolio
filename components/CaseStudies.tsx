import { useEffect, useState } from 'react';
import { caseStudies } from '../portfolio';

export default function CaseStudies() {
  const [openId, setOpenId] = useState<string | null>(null);

  // Links such as #content-id-standardization open that project.
  useEffect(() => {
    const openFromLink = (hash: string) => {
      const id = hash.slice(1);
      if (caseStudies.some((project) => project.id === id)) setOpenId(id);
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]');
      if (link) openFromLink(link.getAttribute('href') || '');
    };
    openFromLink(window.location.hash);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">
          Problems I've helped turn into systems
        </h2>

        <div className="projects">
          {caseStudies.map((project) => {
            const isOpen = openId === project.id;
            const panelId = `${project.id}-details`;
            return (
              <article
                id={project.id}
                key={project.id}
                className={isOpen ? 'project project--open' : 'project'}
              >
                <button
                  className="project__row"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                >
                  <span className="project__result">
                    <strong>{project.impactMetric.value}</strong>{' '}
                    <span>{project.impactMetric.label}</span>
                  </span>
                  <span className="project__text">
                    <span className="project__title">{project.title}</span>
                    <span className="project__summary">{project.summary}</span>
                  </span>
                  <span className="project__toggle" aria-hidden="true" />
                </button>

                <div id={panelId} className="project__details" hidden={!isOpen}>
                  <div>
                    <h3>The problem</h3>
                    <p>{project.problem}</p>
                    <p>{project.context}</p>
                    <h3>My role</h3>
                    <p>{project.role}</p>
                    <h3>Outcome</h3>
                    <p>{project.outcome}</p>
                  </div>
                  <div>
                    <h3>How I approached it</h3>
                    <ol>
                      {project.approach.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <h3>What I learned</h3>
                    <ul>
                      {project.lessons.map((lesson) => (
                        <li key={lesson}>{lesson}</li>
                      ))}
                    </ul>
                    <h3>Tools</h3>
                    <p>{project.tools.join(', ')}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .projects {
          display: grid;
          gap: 6px;
        }
        .project {
          background: var(--slot);
        }
        .project__row {
          display: grid;
          grid-template-columns: 1fr 20px;
          gap: 6px 16px;
          width: 100%;
          padding: 18px 16px 20px;
        }
        .project--open .project__row,
        .project__row:hover {
          background: var(--on);
        }
        .project__result {
          grid-column: 1;
          line-height: 1.2;
        }
        .project__result strong {
          font-size: 1.75rem;
          font-stretch: var(--narrow);
          font-weight: 800;
          line-height: 1;
        }
        .project__text {
          grid-column: 1 / -1;
        }
        .project__title,
        .project__summary {
          display: block;
        }
        .project__title {
          font-size: 1.3rem;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 4px;
        }
        .project__summary {
          max-width: 60ch;
          line-height: 1.45;
        }
        .project__toggle {
          position: relative;
          grid-column: 2;
          grid-row: 1;
          width: 20px;
          height: 20px;
          margin-top: 4px;
        }
        .project__toggle::before,
        .project__toggle::after {
          content: '';
          position: absolute;
          inset: 8.5px 0;
          background: var(--ink);
        }
        .project__toggle::after {
          transform: rotate(90deg);
          transition: transform 0.2s;
        }
        .project--open .project__toggle::after {
          transform: none;
        }
        .project__details:not([hidden]) {
          display: grid;
          gap: 0 56px;
          padding: 4px 16px 28px;
        }
        .project__details h3 {
          margin: 24px 0 6px;
          font-size: 1.0625rem;
          font-weight: 700;
        }
        .project__details p {
          max-width: 65ch;
        }
        .project__details p + p {
          margin-top: 10px;
        }
        .project__details li {
          max-width: 62ch;
          margin: 0 0 6px 20px;
        }
        .project__details ol {
          list-style: decimal;
        }
        .project__details ul {
          list-style: disc;
        }
        @media (min-width: 900px) {
          .project__row {
            grid-template-columns: 208px 1fr 20px;
            gap: 32px;
            padding: 24px 28px 26px;
          }
          .project__result strong {
            display: block;
            margin-bottom: 4px;
            font-size: 2.75rem;
          }
          .project__text {
            grid-column: 2;
          }
          .project__title {
            font-size: 1.6rem;
          }
          .project__toggle {
            grid-column: 3;
          }
          .project__details:not([hidden]) {
            grid-template-columns: 1fr 1fr;
            padding: 8px 28px 36px;
          }
        }
      `}</style>
    </section>
  );
}
