import React from 'react';
import PageShell from '../components/PageShell';

const portraitImg = new URL('../assets/images/page_02_img_01.png', import.meta.url).href;

export default function Introduction() {
  return (
    <PageShell pageNumber={2} className="page-intro">
      <div className="intro-grid">
        <div className="intro-left">
          <h2 className="display-heading intro-heading">
            <span className="text-black">INTR</span>
            <span className="text-coral">ODUCTION</span>
          </h2>
          <div className="intro-portrait-stage">
            <div className="intro-coral-arch" />
            <span className="intro-star star-left">✦</span>
            <span className="intro-star star-right">✦</span>
            <img
              src={portraitImg}
              alt="P S Selva Kumar"
              className="intro-portrait-img"
            />
          </div>
        </div>

        <div className="intro-right">
          <div className="bbox-frame intro-hello-box">
            <span className="bbox-handle tl" />
            <span className="bbox-handle tr" />
            <span className="bbox-handle bl" />
            <span className="bbox-handle br" />
            <span className="bbox-handle tm" />
            <span className="bbox-handle bm" />
            <span className="hero-hello-text">H e l l o !</span>
          </div>

          <p className="intro-copy">
            I am a Creative Graphic Designer with a passion for creating visual
            designs that are creative, modern, and communicative. I focus on
            producing designs that are not only visually appealing but also able
            to deliver messages effectively to the audience.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
