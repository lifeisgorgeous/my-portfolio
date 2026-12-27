import { CSSProperties, Fragment, useState } from 'react';
import { careerData, experience } from '../portfolio';

type CareerProps = {
  now: string; // 'YYYY-MM' of the build, where the current role ends
};

const FIRST_YEAR = Math.min(
  ...experience.map((role) => Number(role.start.slice(0, 4)))
);
const COMPANIES = Array.from(new Set(experience.map((role) => role.company)));

// Months since January of the first year.
function monthIndex(date: string) {
  const [year, month] = date.split('-').map(Number);
  return (year - FIRST_YEAR) * 12 + month - 1;
}

export default function Career({ now }: CareerProps) {
  const [selected, setSelected] = useState(0);
  const yearCount = Number(now.slice(0, 4)) - FIRST_YEAR + 1;
  const years = Array.from({ length: yearCount }, (_, i) => FIRST_YEAR + i);

  return (
    <section id="career" className="section">
      <div className="container">
        <h2 className="section-title">{careerData.title}</h2>
        <div className="career__intro">
          {careerData.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        {/* On wide screens a time grid: one row per company, columns are
            months. On phones the same markup is a list, newest first. */}
        <div
          className="guide"
          style={
            {
              '--months': yearCount * 12,
              '--panel-row': COMPANIES.length + 2,
            } as CSSProperties
          }
        >
          {years.map((year, i) => (
            <div
              key={year}
              className="guide__year"
              aria-hidden="true"
              style={{
                gridColumn: `${i * 12 + 2} / span 12`,
                gridRow: `1 / ${COMPANIES.length + 2}`,
              }}
            >
              {year}
            </div>
          ))}
          {COMPANIES.map((company, i) => (
            <div
              key={company}
              className="guide__company"
              aria-hidden="true"
              style={{ gridRow: i + 2 }}
            >
              {company}
            </div>
          ))}

          {experience.map((role, i) => {
            const isOpen = selected === i;
            const start = monthIndex(role.start);
            const span = monthIndex(role.end || now) - start + 1;
            const panelId = `role-${i}`;
            return (
              <Fragment key={role.start}>
                <h3
                  className={span < 10 ? 'role role--short' : 'role'}
                  style={{
                    gridColumn: `${start + 2} / span ${span}`,
                    gridRow: COMPANIES.indexOf(role.company) + 2,
                  }}
                >
                  <button
                    className="role__button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setSelected(i)}
                  >
                    <span className="role__label">
                      <span className="role__title">{role.role}</span>
                      <span className="role__company">{role.company}</span>
                      <span className="role__date">{role.date}</span>
                    </span>
                  </button>
                </h3>
                <div id={panelId} className="role__panel" hidden={!isOpen}>
                  <p className="role__heading">
                    {role.role}, {role.company}
                  </p>
                  <ul>
                    {role.descBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .career__intro {
          display: grid;
          gap: 14px;
          max-width: 64ch;
          margin-bottom: 36px;
        }
        .guide__year,
        .guide__company,
        .role__heading {
          display: none;
        }
        .role {
          margin-top: 6px;
          font-size: 1.0625rem;
          font-weight: 400;
          line-height: 1.3;
        }
        .role__button {
          display: block;
          width: 100%;
          height: 100%;
          padding: 14px 16px;
          background: var(--slot);
        }
        .role__button:hover,
        .role__button[aria-expanded='true'] {
          background: var(--on);
        }
        .role__label > span {
          display: block;
        }
        .role__title {
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.2;
        }
        .role__panel {
          padding: 18px 16px 22px;
          background: var(--slot);
        }
        .role__panel li {
          max-width: 68ch;
          margin-left: 18px;
          list-style: disc;
        }
        .role__panel li + li {
          margin-top: 8px;
        }

        @media (min-width: 900px) {
          .guide {
            display: grid;
            grid-template-columns: 112px repeat(var(--months), minmax(0, 1fr));
            grid-template-rows: 36px;
            row-gap: 6px;
          }
          .guide__year {
            display: block;
            padding-left: 8px;
            border-left: 1px solid var(--line);
            font-weight: 600;
          }
          .guide__company {
            display: block;
            grid-column: 1;
            align-self: center;
            font-size: 1.2rem;
            font-weight: 700;
          }
          .role {
            position: relative;
            grid-row: 2;
            display: grid;
            min-height: 88px;
            margin: 0;
            padding-right: 4px;
          }
          .role:first-of-type {
            margin-top: 0;
          }
          .role__button {
            padding: 12px;
            font-stretch: var(--narrow);
            line-height: 1.2;
          }
          .role__company {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
          }
          .role__title {
            font-size: 1.15rem;
            margin-bottom: 4px;
          }
          /* Too narrow for text, so the label sits next to the block. */
          .role--short .role__label {
            position: absolute;
            left: 100%;
            top: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            height: 100%;
            padding-inline: 8px;
            background: var(--screen);
            white-space: nowrap;
          }
          .role__panel {
            grid-column: 1 / -1;
            grid-row: var(--panel-row);
            margin-top: 10px;
            padding: 28px 28px 32px;
          }
          .role__heading {
            display: block;
            margin-bottom: 14px;
            font-size: 1.35rem;
            font-weight: 700;
          }
        }
      `}</style>
    </section>
  );
}
