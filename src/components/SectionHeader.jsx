import React from 'react';
import { DESIGNER_INFO } from '../data/portfolioData';

export default function SectionHeader() {
  const handleContactJump = (e) => {
    e.preventDefault();
    const el = document.getElementById('page-22');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <div className="section-top-bar">
      <a
        href="#page-22"
        onClick={handleContactJump}
        className="section-handle"
        aria-label={`Contact ${DESIGNER_INFO.handle}`}
      >
        {DESIGNER_INFO.handle}
      </a>
      <div className="section-top-line" />
      <span className="section-top-dot" aria-hidden="true" />
    </div>
  );
}
