import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const promoImages = [
  {
    src: new URL('../assets/images/page_19_img_01.png', import.meta.url).href,
    alt: 'LED Clipon Frames — Transform Your Brand',
    caption: 'Promotional Design — LED Clipon Frames',
  },
  {
    src: new URL('../assets/images/page_19_img_02.png', import.meta.url).href,
    alt: 'LED Clipon — The Best Way To Showcase Your Products',
    caption: 'Promotional Design — LED Clipon Menu Display',
  },
  {
    src: new URL('../assets/images/page_19_img_03.png', import.meta.url).href,
    alt: 'Clipon Frames — Advertise Outside The Box',
    caption: 'Promotional Design — Clipon Frames',
  },
];

export default function PromotionalDesign({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={19} className="page-promo">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">PROMOTIONAL </span>
          <span className="text-coral">DESIGN</span>
        </h2>
      </div>
      <ProjectGallery
        images={promoImages}
        columns={3}
        onImageClick={(idx) => onOpenLightbox(promoImages, idx)}
      />
    </PageShell>
  );
}
