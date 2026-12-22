import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && images && images[currentIndex];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && currentIndex > 0) onNavigate(currentIndex - 1);
      if (e.key === 'ArrowRight' && currentIndex < images.length - 1)
        onNavigate(currentIndex + 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-content"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {images.length > 1 && currentIndex > 0 && (
              <button
                className="lightbox-nav lightbox-prev"
                onClick={() => onNavigate(currentIndex - 1)}
                aria-label="Previous image"
              >
                <ChevronLeft size={28} />
              </button>
            )}

            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt || 'Portfolio work'}
              className="lightbox-img"
            />

            {images[currentIndex].caption && (
              <p className="lightbox-caption">{images[currentIndex].caption}</p>
            )}

            {images.length > 1 && currentIndex < images.length - 1 && (
              <button
                className="lightbox-nav lightbox-next"
                onClick={() => onNavigate(currentIndex + 1)}
                aria-label="Next image"
              >
                <ChevronRight size={28} />
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
