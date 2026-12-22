import React from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';

export default function ProjectGallery({
  images,
  columns = 2,
  onImageClick,
  className = '',
}) {
  return (
    <div
      className={`project-gallery cols-${columns} ${className}`}
    >
      {images.map((img, idx) => (
        <motion.div
          key={img.src + idx}
          className="gallery-card"
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onImageClick && onImageClick(idx)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && onImageClick) {
              e.preventDefault();
              onImageClick(idx);
            }
          }}
          aria-label={`View ${img.alt || 'design work'} in lightbox`}
        >
          <img
            src={img.src}
            alt={img.alt || 'Portfolio design'}
            loading="lazy"
            className="gallery-img"
          />
          <div className="gallery-hover-badge">
            <ZoomIn size={18} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
