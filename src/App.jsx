import React, { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Lightbox from './components/Lightbox';

import Hero from './sections/Hero';
import Introduction from './sections/Introduction';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Events from './sections/Events';
import SocialMedia from './sections/SocialMedia';
import PrintProduction from './sections/PrintProduction';
import { LEDPanelDesign, LEDLightingDesign } from './sections/LEDDesign';
import FlexDesign from './sections/FlexDesign';
import BottleDesign from './sections/BottleDesign';
import ProductDesign from './sections/ProductDesign';
import BrandIdentity from './sections/BrandIdentity';
import PromotionalDesign from './sections/PromotionalDesign';
import Services from './sections/Services';
import Software from './sections/Software';
import Contact from './sections/Contact';

export default function App() {
  const [lightboxState, setLightboxState] = useState({
    images: [],
    index: null,
  });
  const mainRef = useRef(null);

  const openLightbox = (images, index) => {
    setLightboxState({ images, index });
  };

  const closeLightbox = () => {
    setLightboxState({ images: [], index: null });
  };

  const navigateLightbox = (newIndex) => {
    setLightboxState((prev) => ({ ...prev, index: newIndex }));
  };

  // Convert vertical mouse-wheel scrolling into smooth left-to-right horizontal scrolling
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (lightboxState.index !== null) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      const pageEl = e.target.closest('.portfolio-page');
      if (pageEl) {
        const canScrollVertically = pageEl.scrollHeight > pageEl.clientHeight + 2;
        if (canScrollVertically) {
          const atTop = pageEl.scrollTop <= 0 && e.deltaY < 0;
          const atBottom =
            pageEl.scrollTop + pageEl.clientHeight >= pageEl.scrollHeight - 2 &&
            e.deltaY > 0;
          if (!atTop && !atBottom) {
            return; // Allow inner vertical scroll on smaller screens first
          }
        }
      }

      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [lightboxState.index]);

  return (
    <div className="portfolio-root">
      <Navbar scrollContainerRef={mainRef} />
      <main ref={mainRef} className="horizontal-track">
        <Hero />
        <Introduction />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects onOpenLightbox={openLightbox} />
        <Events onOpenLightbox={openLightbox} />
        <SocialMedia onOpenLightbox={openLightbox} />
        <PrintProduction onOpenLightbox={openLightbox} />
        <LEDPanelDesign onOpenLightbox={openLightbox} />
        <FlexDesign onOpenLightbox={openLightbox} />
        <LEDLightingDesign onOpenLightbox={openLightbox} />
        <BottleDesign onOpenLightbox={openLightbox} />
        <ProductDesign onOpenLightbox={openLightbox} />
        <BrandIdentity onOpenLightbox={openLightbox} />
        <PromotionalDesign onOpenLightbox={openLightbox} />
        <Services onOpenLightbox={openLightbox} />
        <Software />
        <Contact />
      </main>
      <Lightbox
        images={lightboxState.images}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </div>
  );
}
