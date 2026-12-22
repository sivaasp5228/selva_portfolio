import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DESIGNER_INFO, SECTIONS } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', href: '#page-1', label: 'HOME', pages: [1, 2] },
  { id: 'about', href: '#page-3', label: 'ABOUT', pages: [3, 4, 5] },
  { id: 'experience', href: '#page-6', label: 'EXPERIENCE', pages: [6] },
  {
    id: 'portfolio',
    href: '#page-7',
    label: 'PORTFOLIO',
    pages: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
  },
  { id: 'services', href: '#page-20', label: 'SERVICES', pages: [20] },
  { id: 'software', href: '#page-21', label: 'SOFTWARE', pages: [21] },
  { id: 'contact', href: '#page-22', label: 'CONTACT', pages: [22] },
];

export default function Navbar({ scrollContainerRef }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Subtle border/shadow when scrolled horizontally
  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container) return;

    const onScroll = () => {
      setIsScrolled(container.scrollLeft > 12);
    };
    onScroll();
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [scrollContainerRef]);

  // Active-section detection using IntersectionObserver on horizontal track
  useEffect(() => {
    const container = scrollContainerRef?.current || null;
    const pageElements = SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      Boolean
    );
    if (pageElements.length === 0) return;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });

        let bestId = null;
        let bestRatio = 0;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          const pageNum = Number(bestId.replace('page-', ''));
          const matched = NAV_ITEMS.find((item) => item.pages.includes(pageNum));
          if (matched) {
            setActiveNav(matched.id);
          }
        }
      },
      {
        root: container,
        threshold: [0, 0.25, 0.5, 0.75],
      }
    );

    pageElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [scrollContainerRef]);

  const handleNavClick = (e, href, navId) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
    if (navId) {
      setActiveNav(navId);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`top-navbar ${isScrolled ? 'top-navbar--scrolled' : ''}`}
    >
      <nav className="navbar-inner" aria-label="Portfolio navigation">
        <a
          href="#page-1"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, '#page-1', 'home')}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>{DESIGNER_INFO.name}</span>
        </a>

        <div className="navbar-links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={`navbar-link ${isActive ? 'navbar-link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            <div className="mobile-primary-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`mobile-primary-link ${
                      isActive ? 'mobile-primary-link--active' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="mobile-active-dot" />}
                  </a>
                );
              })}
            </div>

            <div className="drawer-divider" />

            <div className="drawer-grid">
              {SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="drawer-link"
                  onClick={(e) => handleNavClick(e, `#${sec.id}`)}
                >
                  <span className="drawer-page-num">
                    {String(sec.page).padStart(2, '0')}
                  </span>
                  <span>{sec.label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
