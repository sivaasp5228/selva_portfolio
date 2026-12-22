import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import PageNavigation from './PageNavigation';

export default function PageShell({ pageNumber, children, className = '' }) {
  return (
    <section id={`page-${pageNumber}`} className={`portfolio-page ${className}`}>
      <motion.div
        className="page-frame"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <SectionHeader />
        <div className="page-body">{children}</div>
        <PageNavigation pageNumber={pageNumber} />
      </motion.div>
    </section>
  );
}
