import React from 'react';
import PageShell from '../components/PageShell';
import { SERVICES_LIST } from '../data/portfolioData';

export default function Services({ onOpenLightbox }) {
  const serviceImages = SERVICES_LIST.map((s) => ({
    src: s.image,
    alt: s.title,
    caption: s.title,
  }));

  return (
    <PageShell pageNumber={20} className="page-services">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">SERVICE</span>
        </h2>
      </div>

      <div className="services-grid">
        {SERVICES_LIST.map((service, idx) => (
          <div key={service.title} className="bbox-frame service-card">
            <span className="bbox-handle tl" />
            <span className="bbox-handle tr" />
            <span className="bbox-handle bl" />
            <span className="bbox-handle br" />
            <span className="bbox-handle tm" />
            <span className="bbox-handle bm" />

            <div
              className="service-img-wrap"
              onClick={() => onOpenLightbox(serviceImages, idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenLightbox(serviceImages, idx);
                }
              }}
            >
              <img src={service.image} alt={service.title} />
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.description}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
