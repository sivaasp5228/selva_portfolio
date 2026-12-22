import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const collection1 = [
  {
    src: new URL('../assets/images/page_09_img_01.jpeg', import.meta.url).href,
    alt: "TechRaga '26 Hackathon Poster",
    caption: "TechRaga '26 — Hackathon",
  },
  {
    src: new URL('../assets/images/page_09_img_02.jpeg', import.meta.url).href,
    alt: "TechRaga '26 Group Dance Poster",
    caption: "TechRaga '26 — Group Dance",
  },
  {
    src: new URL('../assets/images/page_09_img_03.jpeg', import.meta.url).href,
    alt: "TechRaga '26 Business Plan Shark Tank Poster",
    caption: "TechRaga '26 — Business Plan Shark Tank",
  },
  {
    src: new URL('../assets/images/page_09_img_04.jpeg', import.meta.url).href,
    alt: "TechRaga '26 Fashion Show Poster",
    caption: "TechRaga '26 — Fashion Show",
  },
];

const collection2 = [
  {
    src: new URL('../assets/images/page_10_img_01.jpeg', import.meta.url).href,
    alt: 'Hands On IoT: From Sensors to Smart Solutions',
    caption: 'Hands On IoT — KPR College',
  },
  {
    src: new URL('../assets/images/page_10_img_02.jpeg', import.meta.url).href,
    alt: 'MoU Signing Ceremony — KPRCAS & Krishtec',
    caption: 'MoU Signing Ceremony — KPRCAS',
  },
  {
    src: new URL('../assets/images/page_10_img_03.jpeg', import.meta.url).href,
    alt: "Parampara '26 — A Traditional Fashion Show",
    caption: "Parampara '26 — School of Fashion",
  },
  {
    src: new URL('../assets/images/page_10_img_04.png', import.meta.url).href,
    alt: 'Purpose of Life — Dr. h.c. Nik Gugger',
    caption: 'Purpose of Life — Hope Unlimited',
  },
];

export default function SocialMedia({ onOpenLightbox }) {
  return (
    <>
      <PageShell pageNumber={9} className="page-social">
        <div className="center-heading-wrap">
          <h2 className="display-heading">
            <span className="text-black">SOCIAL MEDIA </span>
            <span className="text-coral">POSTERS</span>
          </h2>
        </div>
        <ProjectGallery
          images={collection1}
          columns={4}
          onImageClick={(idx) => onOpenLightbox(collection1, idx)}
        />
      </PageShell>

      <PageShell pageNumber={10} className="page-social">
        <div className="center-heading-wrap">
          <h2 className="display-heading">
            <span className="text-black">SOCIAL MEDIA </span>
            <span className="text-coral">POSTERS</span>
          </h2>
        </div>
        <ProjectGallery
          images={collection2}
          columns={4}
          onImageClick={(idx) => onOpenLightbox(collection2, idx)}
        />
      </PageShell>
    </>
  );
}
