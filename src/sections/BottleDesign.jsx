import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const bottleImages = [
  {
    src: new URL('../assets/images/page_16_img_01.png', import.meta.url).href,
    alt: 'Premium Honey — 100% Pure & Nature Label',
    caption: 'Bottle Design — Premium Honey (Dark Edition)',
  },
  {
    src: new URL('../assets/images/page_16_img_02.png', import.meta.url).href,
    alt: 'RK Farm Store Premium Honey — 100% Natural Label',
    caption: 'Bottle Design — RK Farm Store Premium Honey',
  },
];

export default function BottleDesign({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={16} className="page-bottle">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">BOTTLE </span>
          <span className="text-coral">DESIGN</span>
        </h2>
      </div>

      <div className="bbox-frame bottle-frame">
        <span className="bbox-handle tl" />
        <span className="bbox-handle tr" />
        <span className="bbox-handle bl" />
        <span className="bbox-handle br" />
        <span className="bbox-handle tm" />
        <span className="bbox-handle bm" />

        <ProjectGallery
          images={bottleImages}
          columns={2}
          className="bottle-gallery"
          onImageClick={(idx) => onOpenLightbox(bottleImages, idx)}
        />

        <p className="bottle-desc">
          Designed a professional bottle label that combines strong branding,
          clear typography, and an attractive visual layout to create a
          distinctive and market-ready product identity.
        </p>
      </div>
    </PageShell>
  );
}
