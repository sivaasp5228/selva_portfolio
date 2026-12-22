import React from 'react';
import { ArrowUp } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} {DESIGNER_INFO.name} —{' '}
          {DESIGNER_INFO.role} ({DESIGNER_INFO.handle})
        </p>
        <a href="#page-1" className="footer-top-btn" aria-label="Back to top">
          <span>Back to Top</span>
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
