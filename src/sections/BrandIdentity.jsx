import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const brandBanner = [
  {
    src: new URL('../assets/images/page_18_img_01.png', import.meta.url).href,
    alt: 'the gulp — Beverages | Crunchies Brand Identity Banner',
    caption: 'Brand Identity — the gulp (Chat Shop)',
  },
];

export default function BrandIdentity({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={18} className="page-brand-identity">
      <ProjectGallery
        images={brandBanner}
        columns={1}
        className="brand-banner-gallery"
        onImageClick={() => onOpenLightbox(brandBanner, 0)}
      />

      <div className="brand-identity-footer">
        <div className="brand-identity-title-col">
          <h2 className="brand-identity-title">Brand Identity</h2>
          <p className="brand-identity-sub">
            D e s i g n &nbsp; f o r
            <br />c h a t &nbsp; s h o p
          </p>
        </div>

        <p className="brand-identity-desc">
          This project is one of my best works in designing a visual identity
          for a modern Chat Shop that aimed to build a brand image that is
          elegant, warm, and memorable.
        </p>
      </div>
    </PageShell>
  );
}
