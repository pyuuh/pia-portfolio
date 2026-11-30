import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageLightbox } from './ImageLightbox';
import './Experience.css';

export function Experience({ experience }) {
  const [ref, isVisible] = useRevealOnScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const itemRefs = useRef([]);
  const timelineRef = useRef(null);
  const isManualScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const current = experience[activeIndex] || experience[0];
  const photos = current.previewImages?.length
    ? current.previewImages
    : current.previewImage
      ? [current.previewImage]
      : [];

  useEffect(() => {
    setPhotoIndex(0);
    setLightboxIndex(null);
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleTimelineScroll = () => {
    if (isManualScrollingRef.current) return;
    const container = timelineRef.current;
    if (!container) return;

    const atBottom =
      container.scrollTop + container.clientHeight >= container.scrollHeight - 12;
    if (atBottom) {
      setActiveIndex(experience.length - 1);
      return;
    }

    const anchor = container.scrollTop + container.clientHeight * 0.28;
    let closestIdx = 0;
    let minDist = Infinity;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.offsetTop - anchor);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  const selectAndScrollTo = (idx) => {
    setActiveIndex(idx);
    const container = timelineRef.current;
    const target = itemRefs.current[idx];
    if (!container || !target) return;

    isManualScrollingRef.current = true;
    const targetTop = Math.max(0, target.offsetTop - 16);
    container.scrollTo({ top: targetTop, behavior: 'smooth' });

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 550);
  };

  const activePhoto = photos[photoIndex] || photos[0];
  const hasMultiplePhotos = photos.length > 1;
  const lightboxImages = photos.map((src, idx) => ({
    src,
    alt: `${current.previewTitle} (${current.role}) — Photo ${idx + 1}`,
  }));

  const handlePrevPhoto = () => {
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = () => {
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section id="experience" className="section section-mint">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="oval-label">RELEVANT EXPERIENCE</span>
          <h2 className="section-title">
            Leadership &amp; <span className="accent">Experience</span>
          </h2>
          <p className="section-subtitle">
            Scroll through the timeline or click any role to sync the spotlight card and jump to its details.
          </p>
        </div>

        <div className="exp-interactive-grid">
          {/* Left: Interactive Preview Spotlight Card */}
          <aside className="sticker-card exp-spotlight" aria-live="polite">
            <div className="spotlight-inner">
              <span className="spotlight-tag">{current.previewTag}</span>
              <h3 className="spotlight-title">{current.previewTitle}</h3>

              {activePhoto && (
                <div className="spotlight-photo-wrap">
                  <button
                    type="button"
                    className="spotlight-photo-trigger"
                    onClick={() => setLightboxIndex(photoIndex)}
                    aria-label={`Zoom ${current.previewTitle} photo ${photoIndex + 1}`}
                  >
                    <img
                      src={activePhoto}
                      alt={`${current.previewTitle} photo ${photoIndex + 1}`}
                      className="spotlight-photo"
                      loading="lazy"
                    />
                    <span className="spotlight-zoom-hint" aria-hidden="true">
                      <ZoomIn size={13} />
                      <span>Zoom</span>
                    </span>
                  </button>
                  {hasMultiplePhotos && (
                    <div className="spotlight-photo-controls">
                      <button
                        type="button"
                        className="spotlight-photo-btn"
                        onClick={handlePrevPhoto}
                        aria-label="Previous experience photo"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span className="spotlight-photo-counter">
                        {photoIndex + 1} / {photos.length}
                      </span>
                      <button
                        type="button"
                        className="spotlight-photo-btn"
                        onClick={handleNextPhoto}
                        aria-label="Next experience photo"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <p className="spotlight-note">{current.previewNote}</p>

              <div className="spotlight-meta-box">
                <span className="spotlight-role">{current.role}</span>
                <span className="spotlight-period">{current.period}</span>
              </div>
            </div>

            <div className="spotlight-nav-row">
              <button
                type="button"
                className="spotlight-exp-btn"
                onClick={() => selectAndScrollTo((activeIndex - 1 + experience.length) % experience.length)}
                aria-label="Previous experience"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="spotlight-dots" role="tablist" aria-label="Experience spotlight switcher">
                {experience.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${item.role}`}
                    className={`spotlight-dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => selectAndScrollTo(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="spotlight-exp-btn"
                onClick={() => selectAndScrollTo((activeIndex + 1) % experience.length)}
                aria-label="Next experience"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </aside>

          {/* Right: Scrollable Interactive Timeline */}
          <div
            className="timeline"
            ref={timelineRef}
            onScroll={handleTimelineScroll}
          >
            {experience.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  className="timeline-item"
                  data-index={idx}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                >
                  <div className={`timeline-marker ${isSelected ? 'is-active' : ''}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="13" height="13">
                      <path
                        d="M12 1 L14 8 L20 4 L16 10 L23 12 L16 14 L20 20 L14 16 L12 23 L10 16 L4 20 L8 14 L1 12 L8 10 L4 4 L10 8 Z"
                        fill="#1B231E"
                      />
                    </svg>
                  </div>
                  <button
                    type="button"
                    className={`sticker-card timeline-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => selectAndScrollTo(idx)}
                  >
                    <div className="timeline-top">
                      <h3 className="timeline-role">{item.role}</h3>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <p className="timeline-org">{item.organization}</p>
                    <ul className="timeline-list">
                      {item.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {item.tags?.length > 0 && (
                      <div className="timeline-tags" aria-label="Skills">
                        {item.tags.map((tag) => (
                          <span key={tag} className="timeline-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ImageLightbox
        images={lightboxImages}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
