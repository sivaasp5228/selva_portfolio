import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PageNavigation({ pageNumber, totalPages = 22 }) {
  const prevPage = pageNumber > 1 ? `page-${pageNumber - 1}` : null;
  const nextPage = pageNumber < totalPages ? `page-${pageNumber + 1}` : null;

  const scrollToPage = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <div className="section-bottom-bar">
      <div className="bottom-badge" aria-hidden="true">
        <div className="bottom-badge-inner" />
      </div>
      <div className="section-bottom-line" />
      <div className="page-indicator-group">
        {prevPage ? (
          <a
            href={`#${prevPage}`}
            onClick={(e) => scrollToPage(e, prevPage)}
            className="page-nav-arrow"
            aria-label={`Previous page (Page ${pageNumber - 1})`}
          >
            <ChevronLeft size={20} strokeWidth={3} />
          </a>
        ) : (
          <span className="page-nav-arrow disabled" aria-hidden="true">
            <ChevronLeft size={20} strokeWidth={3} />
          </span>
        )}

        <span className="page-number-box">Page {pageNumber}</span>

        {nextPage ? (
          <a
            href={`#${nextPage}`}
            onClick={(e) => scrollToPage(e, nextPage)}
            className="page-nav-arrow"
            aria-label={`Next page (Page ${pageNumber + 1})`}
          >
            <ChevronRight size={20} strokeWidth={3} />
          </a>
        ) : (
          <span className="page-nav-arrow disabled" aria-hidden="true">
            <ChevronRight size={20} strokeWidth={3} />
          </span>
        )}
      </div>
    </div>
  );
}
