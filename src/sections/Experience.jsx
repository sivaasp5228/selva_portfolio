import React from 'react';
import PageShell from '../components/PageShell';
import { WORK_EXPERIENCE } from '../data/portfolioData';

const expImg = new URL('../assets/images/page_06_img_01.jpeg', import.meta.url).href;

export default function Experience() {
  return (
    <PageShell pageNumber={6} className="page-experience">
      <div className="exp-grid">
        <div className="exp-left">
          <h2 className="display-heading exp-heading">
            <span className="text-coral">WORK</span>
            <br />
            <span className="text-black">EXPERIENCE</span>
          </h2>
          <div className="exp-img-wrap">
            <img src={expImg} alt="Creative design team collaboration" />
          </div>
        </div>

        <div className="exp-right">
          {WORK_EXPERIENCE.map((item) => (
            <div key={item.role} className="exp-item">
              <h3 className="exp-role">
                <span className="exp-bullet">•</span> {item.role}
              </h3>
              <p className="exp-period">{item.period}</p>
              <p className="exp-details">{item.details}</p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
