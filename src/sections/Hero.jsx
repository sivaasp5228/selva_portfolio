import React from 'react';
import PageShell from '../components/PageShell';
import { DESIGNER_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <PageShell pageNumber={1} className="page-hero">
      <div className="hero-center">
        <div className="bbox-frame hero-hello-box">
          <span className="bbox-handle tl" />
          <span className="bbox-handle tr" />
          <span className="bbox-handle bl" />
          <span className="bbox-handle br" />
          <span className="bbox-handle tm" />
          <span className="bbox-handle bm" />
          <span className="hero-hello-text">H e l l o !</span>
        </div>

        <h1 className="hero-portfolio-title" aria-label="PORTFOLIO">
          <span>P</span>
          <span className="hero-o-accent" aria-hidden="true">
            <span className="o-top" />
            <span className="o-bottom" />
          </span>
          <span>RTFOL</span>
          <span className="hero-i-spark">
            I<span className="spark-star">✦</span>
          </span>
          <span>O</span>
        </h1>

        <p className="hero-subtitle">C r e a t i v e &nbsp; G r a p h i c &nbsp; D e s i g n e r</p>

        <div className="hero-name-pill">{DESIGNER_INFO.name}</div>
      </div>
    </PageShell>
  );
}
