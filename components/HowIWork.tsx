import { processSteps } from '../portfolio';

export default function HowIWork() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">How I take a problem to a product</h2>
        <ol className="steps">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <h3>
                {i + 1}. {step.title}
              </h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>

      <style jsx>{`
        .steps {
          display: grid;
          gap: 14px;
        }
        .steps li {
          display: grid;
          grid-template-columns: 8.25rem 1fr;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid var(--line);
        }
        h3 {
          font-size: 1.15rem;
          line-height: 1.4;
        }
        p {
          color: var(--dim);
          line-height: 1.45;
        }
        @media (min-width: 900px) {
          .steps {
            grid-template-columns: repeat(5, 1fr);
            gap: 24px;
          }
          .steps li {
            display: block;
          }
          h3 {
            margin-bottom: 6px;
          }
        }
      `}</style>
    </section>
  );
}
