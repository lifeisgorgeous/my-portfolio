import React from 'react';
import { projects } from '../portfolio';

export default function ModernProjects() {
  if (!projects || projects.length === 0) return null;

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">Featured Work</span>
          <span className="dot">.</span>
        </h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.name}</h3>
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" aria-label="External Link">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    )}
                  </div>
                </div>
                <p className="project-desc">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .projects-section {
          background-color: var(--bg-deep);
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          margin-bottom: 4rem;
        }

        .dot {
          color: var(--neon-purple);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-card {
          background: var(--bg-surface);
          border-radius: var(--radius-lg);
          padding: 2rem;
          height: 100%;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: var(--transition-fast);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--neon-blue), var(--neon-purple));
          transform: scaleX(0);
          transform-origin: left;
          transition: var(--transition-slow);
        }

        .project-card:hover {
          transform: translateY(-5px);
          background: var(--bg-surface-light);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .project-card:hover::before {
          transform: scaleX(1);
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .project-title {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 0;
        }

        .project-links {
          display: flex;
          gap: 1rem;
        }

        .project-links a {
          color: var(--text-secondary);
        }

        .project-links a:hover {
          color: var(--neon-blue);
        }

        .project-desc {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }
      `}</style>
    </section>
  );
}
