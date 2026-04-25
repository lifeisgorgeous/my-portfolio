import React from 'react';
import { skillsSection, SkillBars } from '../portfolio';

export default function ModernSkills() {
  if (!skillsSection || !skillsSection.data || skillsSection.data.length === 0) return null;

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">The Arsenal</span>
          <span className="dot">.</span>
        </h2>
        
        {skillsSection.data.map((section, idx) => (
          <div className="skills-grid" key={idx}>
            <div className="skills-content">
               <h3 className="skills-subtitle">{section.title}</h3>
               <ul className="skills-list">
                 {section.skills.map((skill: React.ReactNode, i: number) => (
                   <li key={i}>{skill}</li>
                 ))}
               </ul>

               {SkillBars && SkillBars.length > 0 && (
                 <div className="skill-bars">
                   {SkillBars.map((bar, i) => (
                     <div className="skill-progress-container" key={i}>
                       <div className="skill-info">
                         <span className="skill-name font-mono">{bar.Stack}</span>
                         <span className="skill-percentage font-mono">{bar.progressPercentage}%</span>
                       </div>
                       <div className="progress-bar-bg">
                         <div 
                           className="progress-bar-fill" 
                           style={{ width: `${bar.progressPercentage}%` }}
                         ></div>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
            </div>

            <div className="software-skills">
              {section.softwareSkills.map((software, i) => (
                <div className="software-skill-chip" key={i}>
                  <span className="software-name font-mono">{software.skillName}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .skills-section {
          background-color: var(--bg-deep);
          position: relative;
        }

        .skills-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 400px;
          background: radial-gradient(ellipse, var(--neon-blue-glow) 0%, transparent 60%);
          z-index: 0;
          opacity: 0.5;
        }

        .container {
          position: relative;
          z-index: 1;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          margin-bottom: 4rem;
        }

        .dot {
          color: var(--neon-blue);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
        }

        @media (min-width: 992px) {
          .skills-grid {
            grid-template-columns: 3fr 2fr;
          }
        }

        .skills-subtitle {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .skills-list {
          list-style: none;
          margin-bottom: 3rem;
        }

        .skills-list li {
          color: var(--text-secondary);
          margin-bottom: 1rem;
          line-height: 1.6;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .skill-bars {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
          font-size: 0.9rem;
        }

        .progress-bar-bg {
          height: 6px;
          background: var(--bg-surface-light);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--neon-blue), var(--neon-purple));
          border-radius: var(--radius-full);
          transition: width 1s ease-in-out;
        }

        .software-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          align-content: flex-start;
        }

        .software-skill-chip {
          background: var(--bg-surface);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-full);
          transition: var(--transition-fast);
        }

        .software-skill-chip:hover {
          border-color: var(--neon-purple);
          background: rgba(176, 38, 255, 0.1);
          transform: translateY(-2px);
        }

        .software-name {
          color: var(--text-primary);
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
}
