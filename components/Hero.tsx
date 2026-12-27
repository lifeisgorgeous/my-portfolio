import { greetings, heroData } from '../portfolio';
import IdMerge from './IdMerge';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">{heroData.headline}</h1>

        <div className="hero__visual">
          <IdMerge />
        </div>

        <div className="hero__about">
          <img
            src="/img/solaiman-hridoy.webp"
            alt={greetings.name}
            width="640"
            height="640"
          />
          <p>{heroData.intro}</p>
          <div className="hero__actions">
            <a className="button button--solid" href={heroData.primaryCTA.href}>
              {heroData.primaryCTA.label}
            </a>
            <a
              className="button"
              href={heroData.secondaryCTA.href}
              target="_blank"
              rel="noreferrer"
            >
              {heroData.secondaryCTA.label}
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          background: var(--on);
        }
        .hero__inner {
          display: grid;
          gap: 32px;
          padding-block: 28px 48px;
        }
        .hero__title {
          font-size: clamp(2.75rem, 7.4vw, 6rem);
          font-stretch: var(--narrow);
          font-weight: 800;
          line-height: 0.98;
          letter-spacing: -0.015em;
        }
        .hero__about {
          display: grid;
          grid-template-columns: 88px 1fr;
          gap: 20px;
          align-items: start;
        }
        .hero__about img {
          width: 88px;
          height: 88px;
          object-fit: cover;
        }
        .hero__about p {
          max-width: 58ch;
        }
        .hero__actions {
          grid-column: 1 / -1;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        @media (min-width: 900px) {
          .hero__inner {
            grid-template-columns: 7fr 5fr;
            column-gap: 64px;
            row-gap: 44px;
            padding-block: 56px 72px;
          }
          .hero__visual {
            grid-row: 1 / 3;
            grid-column: 2;
            align-self: center;
          }
          .hero__about {
            grid-template-columns: 144px 1fr;
            gap: 24px;
          }
          .hero__about img {
            width: 144px;
            height: 144px;
          }
          .hero__actions {
            grid-column: 2;
          }
        }
      `}</style>
    </section>
  );
}
