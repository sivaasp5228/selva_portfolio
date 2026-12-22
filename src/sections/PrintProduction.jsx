import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const fabricImages = [
  {
    src: new URL('../assets/images/page_11_img_01.png', import.meta.url).href,
    alt: 'Fabric Standee — Mercedes-Benz',
    caption: 'Fabric Print Design — Mercedes-Benz Standee',
  },
  {
    src: new URL('../assets/images/page_11_img_02.png', import.meta.url).href,
    alt: 'Fabric Standee — Audi',
    caption: 'Fabric Print Design — Audi Standee',
  },
];

const cliponImages = [
  {
    src: new URL('../assets/images/page_12_img_01.png', import.meta.url).href,
    alt: 'LED Clipon Frames — Rado Silver Profile',
    caption: 'Clipon Boards — Silver Profile',
  },
  {
    src: new URL('../assets/images/page_12_img_02.png', import.meta.url).href,
    alt: 'LED Clipon Frames — Jewelry Wooden Profile',
    caption: 'Clipon Boards — Wooden Profile',
  },
];

export default function PrintProduction({ onOpenLightbox }) {
  return (
    <>
      <PageShell pageNumber={11} className="page-print">
        <div className="center-heading-wrap">
          <h2 className="display-heading">
            <span className="text-black">PRINT </span>
            <span className="text-coral">PRODUCTION</span>
          </h2>
        </div>
        <div className="split-gallery-row">
          <ProjectGallery
            images={fabricImages}
            columns={2}
            className="split-gallery-left"
            onImageClick={(idx) => onOpenLightbox(fabricImages, idx)}
          />
          <div className="split-side-label">
            <h3>FABRIC PRINT DESIGN</h3>
          </div>
        </div>
      </PageShell>

      <PageShell pageNumber={12} className="page-print">
        <div className="center-heading-wrap">
          <h2 className="display-heading">
            <span className="text-black">PRINT </span>
            <span className="text-coral">PRODUCTION</span>
          </h2>
        </div>
        <div className="split-gallery-row">
          <ProjectGallery
            images={cliponImages}
            columns={2}
            className="split-gallery-left"
            onImageClick={(idx) => onOpenLightbox(cliponImages, idx)}
          />
          <div className="split-side-label">
            <h3>CLIPON BOARDS</h3>
          </div>
        </div>
      </PageShell>
    </>
  );
}
