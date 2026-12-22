import React from 'react';
import PageShell from '../components/PageShell';
import ProjectGallery from '../components/ProjectGallery';

const eventImages = [
  {
    src: new URL('../assets/images/page_08_img_01.jpeg', import.meta.url).href,
    alt: 'META MEET 2.0 — KPR College of Arts Science and Research',
    caption: 'META MEET 2.0 — Leadership Talk Series',
  },
  {
    src: new URL('../assets/images/page_08_img_02.jpeg', import.meta.url).href,
    alt: "TechRaga '26 — A Mega Inter Collegiate Fest",
    caption: "TechRaga '26 — Mega Inter Collegiate Fest",
  },
];

export default function Events({ onOpenLightbox }) {
  return (
    <PageShell pageNumber={8} className="page-events">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">BIG LEVEL EVENTS </span>
          <span className="text-coral">POSTERS</span>
        </h2>
      </div>

      <ProjectGallery
        images={eventImages}
        columns={2}
        className="events-gallery"
        onImageClick={(idx) => onOpenLightbox(eventImages, idx)}
      />
    </PageShell>
  );
}
