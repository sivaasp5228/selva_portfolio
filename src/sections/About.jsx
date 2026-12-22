import React from 'react';
import PageShell from '../components/PageShell';
import { DESIGNER_INFO } from '../data/portfolioData';

const imgTopRight = new URL('../assets/images/page_03_img_01.jpeg', import.meta.url).href;
const imgBottomLeft = new URL('../assets/images/page_03_img_02.jpeg', import.meta.url).href;

export default function About() {
  return (
    <PageShell pageNumber={3} className="page-about">
      <div className="about-header-row">
        <h2 className="display-heading">
          <span className="text-black">ABOUT </span>
          <span className="text-coral">ME</span>
        </h2>

        <div className="bbox-frame about-name-box">
          <span className="bbox-handle tl" />
          <span className="bbox-handle tr" />
          <span className="bbox-handle bl" />
          <span className="bbox-handle br" />
          <span className="bbox-handle tm" />
          <span className="bbox-handle bm" />
          <span className="about-name-text">{DESIGNER_INFO.name}</span>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-cell about-text-top">
          <p>
            My name is <strong>Selvakumar</strong>, and I am a{' '}
            <strong>Graphic Designer</strong> with 3 years of professional
            experience in the creative design field.
          </p>
        </div>

        <div className="about-cell about-img-cell">
          <img src={imgTopRight} alt="Color swatches and design workspace" />
        </div>

        <div className="about-cell about-img-cell">
          <img src={imgBottomLeft} alt="Graphic designer working on laptop" />
        </div>

        <div className="about-cell about-text-bottom">
          <p>
            Currently, I am working as a Graphic Designer at{' '}
            <strong>KPR College of Arts Science and Research</strong>, where I
            create a wide range of creative materials, including posters, social
            media designs, event creatives, promotional materials, and other
            visual content for various departments and college activities
          </p>
        </div>
      </div>
    </PageShell>
  );
}
