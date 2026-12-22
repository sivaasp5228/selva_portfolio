import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const flexImages = [
  {
    src: new URL('../assets/images/page_14_img_01.png', import.meta.url).href,
    alt: 'Bharti Flex Board Banner',
    caption: 'Flex Design — Bharti Flex Board',
  },
  {
    src: new URL('../assets/images/page_14_img_03.png', import.meta.url).href,
    alt: 'Babu Autos Multi Branded Service Center',
    caption: 'Flex Design — Babu Autos',
  },
  {
    src: new URL('../assets/images/page_14_img_02.png', import.meta.url).href,
    alt: 'Pollachi Traffic Police & Shanthi Hotel 48x18 Flex',
    caption: 'Flex Design — 48.00" × 18.00" Signage',
  },
];

export default function FlexDesign({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={14} className="page-flex">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">FLEX </span>
          <span className="text-coral">DESIGN</span>
        </h2>
      </div>
      <ProjectGallery
        images={flexImages}
        columns={3}
        className="flex-gallery"
        onImageClick={(idx) => onOpenLightbox(flexImages, idx)}
      />
    </PageShell>
  );
}
