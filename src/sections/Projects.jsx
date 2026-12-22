import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const brandImages = [
  {
    src: new URL('../assets/images/page_07_img_01.jpeg', import.meta.url).href,
    alt: 'Pylon Board — Maarran Sign & Displays',
    caption: 'Brand Identity Design — Pylon Board',
  },
  {
    src: new URL('../assets/images/page_07_img_02.jpeg', import.meta.url).href,
    alt: 'Rollup Standee — Maarran Sign & Displays',
    caption: 'Brand Identity Design — Rollup Standee',
  },
  {
    src: new URL('../assets/images/page_07_img_03.png', import.meta.url).href,
    alt: 'Fabric Standee — Audi / Maarran',
    caption: 'Brand Identity Design — Fabric Standee',
  },
];

const companyImages = [
  {
    src: new URL('../assets/images/page_07_img_04.jpeg', import.meta.url).href,
    alt: 'LED Flanges — Chai Central',
    caption: 'Company Profile Design — LED Flanges',
  },
  {
    src: new URL('../assets/images/page_07_img_05.jpeg', import.meta.url).href,
    alt: 'LED Clipon Frames — Rado',
    caption: 'Company Profile Design — LED Clipon Frames',
  },
  {
    src: new URL('../assets/images/page_07_img_06.jpeg', import.meta.url).href,
    alt: 'Fabric Signages — Maarran',
    caption: 'Company Profile Design — Fabric Signages',
  },
];

export default function Projects({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={7} className="page-projects">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">PROJECT </span>
          <span className="text-coral">PORTFOLIO</span>
        </h2>
      </div>

      <div className="projects-two-col">
        <div className="bbox-frame project-box">
          <span className="bbox-handle tl" />
          <span className="bbox-handle tr" />
          <span className="bbox-handle bl" />
          <span className="bbox-handle br" />
          <span className="bbox-handle tm" />
          <span className="bbox-handle bm" />

          <h3 className="project-box-title">Brand Identity Design</h3>
          <p className="project-box-desc">
            Designed complete visual identities for various brands, including
            logo creation, color selection, typography, and brand guidelines to
            build a strong and professional brand character.
          </p>
          <ProjectGallery
            images={brandImages}
            columns={3}
            onImageClick={(idx) => onOpenLightbox(brandImages, idx)}
          />
        </div>

        <div className="bbox-frame project-box">
          <span className="bbox-handle tl" />
          <span className="bbox-handle tr" />
          <span className="bbox-handle bl" />
          <span className="bbox-handle br" />
          <span className="bbox-handle tm" />
          <span className="bbox-handle bm" />

          <h3 className="project-box-title">Company Profile Design</h3>
          <p className="project-box-desc">
            Created professional company profile designs that present a
            company’s identity in an informative and visually appealing way.
          </p>
          <ProjectGallery
            images={companyImages}
            columns={3}
            onImageClick={(idx) => onOpenLightbox(companyImages, idx)}
          />
        </div>
      </div>
    </PageShell>
  );
}
