import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import './ImageLightbox.css';

/**
 * Reusable full-screen lightbox for viewing single or multiple photos.
 */
export function ImageLightbox({ images = [], initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex ?? 0);
  const [isZoomed, setIsZoomed] = useState(false);
  const closeBtnRef = useRef(null);

  const normalized = images.map((item) =>
    typeof item === 'string' ? { src: item, alt: 'Photo preview' } : item
  );
  const isOpen = initialIndex !== null && initialIndex !== undefined && normalized[currentIndex];

  useEffect(() => {
    if (initialIndex !== null && initialIndex !== undefined) {
      setCurrentIndex(initialIndex);
      setIsZoomed(false);
    }
  }, [initialIndex]);

  useEffect(() => {
    if (initialIndex === null || initialIndex === undefined) return undefined;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }

      if (normalized.length > 1) {
        if (e.key === 'ArrowLeft') {
          setIsZoomed(false);
          setCurrentIndex((prev) => (prev - 1 + normalized.length) % normalized.length);
        } else if (e.key === 'ArrowRight') {
          setIsZoomed(false);
          setCurrentIndex((prev) => (prev + 1) % normalized.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [initialIndex, normalized.length, onClose]);

  if (!isOpen) return null;

  const active = normalized[currentIndex];
  const hasMultiple = normalized.length > 1;

  const handlePrev = (e) => {
    e.stopPropagation();
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + normalized.length) % normalized.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % normalized.length);
  };

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Full photo viewer"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-topbar">
          <div className="lightbox-topbar-left">
            {hasMultiple && (
              <span className="lightbox-counter">
                {currentIndex + 1} / {normalized.length}
              </span>
            )}
            <button
              type="button"
              className="lightbox-zoom-btn"
              onClick={() => setIsZoomed((prev) => !prev)}
              aria-label={isZoomed ? 'Reset zoom' : 'Zoom in photo'}
            >
              {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              <span>{isZoomed ? 'Fit' : 'Zoom'}</span>
            </button>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            <X size={20} />
          </button>
        </div>

        <div className={`lightbox-media-row ${isZoomed ? 'is-zoomed' : ''}`}>
          {hasMultiple && !isZoomed && (
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={handlePrev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <div className={`lightbox-img-scroll ${isZoomed ? 'is-zoomed' : ''}`}>
            <img
              src={active.src}
              alt={active.alt}
              className={`lightbox-img ${isZoomed ? 'is-zoomed' : ''}`}
              onClick={() => setIsZoomed((prev) => !prev)}
              title={isZoomed ? 'Click to fit screen' : 'Click to zoom in'}
            />
          </div>

          {hasMultiple && !isZoomed && (
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={handleNext}
              aria-label="Next photo"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {active.alt && <p className="lightbox-caption">{active.alt}</p>}
      </div>
    </div>
  );
}
