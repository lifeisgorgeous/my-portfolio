import { idMergeData } from '../portfolio';

// Three platforms, three IDs for one show, landing on a single shared ID.
export default function IdMerge() {
  const { before, after, caption } = idMergeData;

  return (
    <figure className="merge">
      <div className="merge__grid">
        {before.map((item) => (
          <div className="merge__channel" key={item.platform}>
            <span className="merge__platform">{item.platform}</span>
            <span className="merge__id">{item.id}</span>
          </div>
        ))}
        <div className="merge__after">
          <span>One ID everywhere</span>
          <strong>{after}</strong>
        </div>
      </div>
      <figcaption>{caption}</figcaption>

      <style jsx>{`
        .merge__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          column-gap: 6px;
        }
        .merge__channel {
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          height: 188px;
        }
        .merge__platform {
          padding-bottom: 6px;
          font-weight: 650;
          font-size: 1rem;
        }
        .merge__id {
          display: flex;
          align-items: flex-end;
          padding: 10px;
          background: #fff;
          font-size: clamp(0.95rem, 4.2vw, 1.15rem);
          font-stretch: 75%;
          font-weight: 600;
          line-height: 1.2;
          animation: land 0.7s cubic-bezier(0.3, 0, 0.2, 1) both;
        }
        /* Different heights: the IDs never lined up. */
        .merge__channel:nth-child(1) .merge__id {
          height: 92px;
          --drop: -40px;
        }
        .merge__channel:nth-child(2) .merge__id {
          height: 148px;
          --drop: -16px;
          animation-delay: 0.12s;
        }
        .merge__channel:nth-child(3) .merge__id {
          height: 60px;
          --drop: -64px;
          animation-delay: 0.24s;
        }
        .merge__after {
          grid-column: 1 / -1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 16px 16px 14px;
          background: var(--ink);
          color: #fff;
          animation: join 0.7s 0.75s cubic-bezier(0.3, 0, 0.2, 1) both;
        }
        .merge__after strong {
          color: var(--on);
          font-size: clamp(2.5rem, 12vw, 4rem);
          font-stretch: var(--narrow);
          font-weight: 800;
          line-height: 1;
        }
        figcaption {
          margin-top: 12px;
          font-size: 0.95rem;
        }
        @keyframes land {
          from {
            transform: translateY(var(--drop));
          }
        }
        @keyframes join {
          from {
            clip-path: inset(0 100% 0 0);
          }
          to {
            clip-path: inset(0);
          }
        }
      `}</style>
    </figure>
  );
}
