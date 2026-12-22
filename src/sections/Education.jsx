import React from 'react';
import PageShell from '../components/PageShell';
import { EDUCATION_LIST } from '../data/portfolioData';

export default function Education() {
  const hsc = EDUCATION_LIST[0];
  const bsc = EDUCATION_LIST[1];
  const ma = EDUCATION_LIST[2];

  return (
    <PageShell pageNumber={4} className="page-education">
      <div className="edu-grid">
        <div className="edu-left">
          <h2 className="display-heading">
            <span className="text-coral">EDU</span>
            <span className="text-black">CATION</span>
          </h2>

          <div className="edu-hsc-block">
            <h3 className="edu-title">{hsc.title}</h3>
            <p className="edu-subtitle">{hsc.subtitle}</p>
            <p className="edu-desc">{hsc.description}</p>
          </div>

          <div className="edu-hsc-img">
            <img src={hsc.image} alt="Computer Science & Design Software" />
          </div>
        </div>

        <div className="edu-right">
          <div className="edu-degree-row">
            <div className="edu-degree-text">
              <h3 className="edu-title">{bsc.title}</h3>
              <p className="edu-subtitle">{bsc.subtitle}</p>
              <p className="edu-note">{bsc.degreeNote}</p>
              <p className="edu-desc">{bsc.description}</p>
            </div>
            <div className="edu-degree-img">
              <img src={bsc.image} alt="Rathinam College of Arts and Science" />
            </div>
          </div>

          <div className="edu-degree-row">
            <div className="edu-degree-text">
              <h3 className="edu-title">{ma.title}</h3>
              <p className="edu-subtitle">{ma.subtitle}</p>
              <p className="edu-note">{ma.degreeNote}</p>
              <p className="edu-desc">{ma.description}</p>
            </div>
            <div className="edu-degree-img">
              <img src={ma.image} alt="Madurai Kamaraj University College" />
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
