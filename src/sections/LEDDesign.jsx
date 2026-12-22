import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const ledPanelImages = [
  {
    src: new URL('../assets/images/page_13_img_01.png', import.meta.url).href,
    alt: 'LED Slim Frame — Mercedes-Benz',
    caption: 'LED Panel Design — LED Slim Frame',
  },
  {
    src: new URL('../assets/images/page_13_img_02.png', import.meta.url).href,
    alt: 'Sri Sakthi Cinemas LED Wall Design',
    caption: 'LED Wall Design — Sri Sakthi Cinemas',
  },
];

const ledLightingImages = [
  {
    src: new URL('../assets/images/page_15_img_01.png', import.meta.url).href,
    alt: 'Vel Enterprises Ice Cream Signage',
    caption: 'LED Lighting Design — Vel Enterprises',
  },
  {
    src: new URL('../assets/images/page_15_img_02.png', import.meta.url).href,
    alt: 'Park Mansion House Name Board',
    caption: 'LED Lighting Design — House Name Board',
  },
  {
    src: new URL('../assets/images/page_15_img_03.png', import.meta.url).href,
    alt: 'Smart Signage — Maarran',
    caption: 'LED Lighting Design — Smart Signage',
  },
  {
    src: new URL('../assets/images/page_15_img_04.png', import.meta.url).href,
    alt: 'Pylon Board — Deli Fressh',
    caption: 'LED Lighting Design — Pylon Board',
  },
];

export function LEDPanelDesign({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={13} className="page-led-panel">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">LED PANNEL </span>
          <span className="text-coral">DESIGN</span>
        </h2>
      </div>
      <div className="led-panel-row">
        <ProjectGallery
          images={ledPanelImages}
          columns={2}
          className="led-panel-gallery"
          onImageClick={(idx) => onOpenLightbox(ledPanelImages, idx)}
        />
        <div className="split-side-label led-wall-label">
          <h3>
            LED
            <br />
            WALL
            <br />
            DESIGN
          </h3>
        </div>
      </div>
    </PageShell>
  );
}

export function LEDLightingDesign({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={15} className="page-led-lighting">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">LED LIGHTING </span>
          <span className="text-coral">DESIGN</span>
        </h2>
      </div>
      <ProjectGallery
        images={ledLightingImages}
        columns={4}
        onImageClick={(idx) => onOpenLightbox(ledLightingImages, idx)}
      />
    </PageShell>
  );
}
