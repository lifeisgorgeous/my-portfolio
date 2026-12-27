import { articles } from '../portfolio';

// Hidden until portfolio.ts has at least one article.
export default function WritingInsights() {
  if (articles.length === 0) return null;

  return (
    <section id="writing" className="section">
      <div className="container">
        <h2 className="section-title">Writing</h2>
        <ul>
          {articles.map((article) => (
            <li key={article.href}>
              <a href={article.href}>{article.title}</a>
              {article.date && <span>{article.date}</span>}
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        li {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 4px 24px;
          padding-block: 14px;
          border-top: 1px solid var(--line);
        }
        a {
          font-size: 1.2rem;
          font-weight: 700;
        }
        span {
          color: var(--dim);
        }
      `}</style>
    </section>
  );
}
