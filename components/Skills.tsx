import { certifications, skillGroups } from '../portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container skills">
        <div>
          <h2 className="section-title">What I work with</h2>
          <dl>
            {skillGroups.map((group) => (
              <div className="skills__row" key={group.category}>
                <dt>{group.category}</dt>
                <dd>{group.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="section-title">Certificates</h2>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name}>
                <h3>{cert.name}</h3>
                <p>
                  {[cert.issuer, cert.date].filter(Boolean).join(', ')}
                  {cert.credentialId && (
                    <span className="skills__id">ID {cert.credentialId}</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .skills {
          display: grid;
          gap: var(--section) 72px;
        }
        .skills__row,
        li {
          padding-block: 12px;
          border-top: 1px solid var(--line);
        }
        .skills__row {
          display: grid;
          grid-template-columns: 6.5rem 1fr;
          gap: 12px;
        }
        dt,
        h3 {
          font-size: 1.0625rem;
          font-weight: 700;
          line-height: 1.4;
        }
        dd,
        p {
          color: var(--dim);
          line-height: 1.45;
        }
        p {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 0 16px;
        }
        .skills__id {
          font-stretch: 85%;
        }
        @media (min-width: 900px) {
          .skills {
            grid-template-columns: 1fr 1fr;
          }
          .skills__row {
            grid-template-columns: 8.5rem 1fr;
          }
        }
      `}</style>
    </section>
  );
}
