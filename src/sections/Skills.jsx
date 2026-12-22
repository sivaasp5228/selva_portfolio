import React from 'react';
import PageShell from '../components/PageShell';
import { PERSONAL_SKILLS } from '../data/portfolioData';

export default function Skills() {
  return (
    <PageShell pageNumber={5} className="page-skills">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">PERSONAL </span>
          <span className="text-coral">SKILL</span>
        </h2>
      </div>

      <div className="skills-grid">
        {PERSONAL_SKILLS.map((skill) => (
          <div key={skill.title} className="bbox-frame skill-card">
            <span className="bbox-handle tl" />
            <span className="bbox-handle tr" />
            <span className="bbox-handle bl" />
            <span className="bbox-handle br" />
            <span className="bbox-handle tm" />
            <span className="bbox-handle bm" />

            <div className="skill-img-wrap">
              <img src={skill.image} alt={skill.title} />
            </div>
            <h3 className="skill-title">{skill.title}</h3>
            <p className="skill-desc">{skill.description}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
