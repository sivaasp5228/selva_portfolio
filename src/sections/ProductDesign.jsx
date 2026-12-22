import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const productImages = [
  {
    src: new URL('../assets/images/page_17_img_01.png', import.meta.url).href,
    alt: 'Premium Honey Jar Mockup — Dark Edition',
    caption: 'Product Design — Premium Honey Jar',
  },
  {
    src: new URL('../assets/images/page_17_img_02.png', import.meta.url).href,
    alt: 'RK Farm Store Premium Honey Jar Mockup',
    caption: 'Product Design — RK Farm Store Honey Jar',
  },
];

export default function ProductDesign({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={17} className="page-product">
      <div className="product-staggered-grid">
        <div className="product-col-left">
          <h2 className="display-heading">
            <span className="text-black">PRODUCT</span>
          </h2>
          <ProjectGallery
            images={[productImages[0]]}
            columns={1}
            onImageClick={() => onOpenLightbox(productImages, 0)}
          />
        </div>

        <div className="product-col-right">
          <h2 className="display-heading product-design-word">
            <span className="text-coral">DESIGN</span>
          </h2>
          <ProjectGallery
            images={[productImages[1]]}
            columns={1}
            onImageClick={() => onOpenLightbox(productImages, 1)}
          />
        </div>
      </div>
    </PageShell>
  );
}
