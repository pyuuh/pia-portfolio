import { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const screenshots = project?.screenshots || [];
  const isLightboxOpen = lightboxIndex !== null && screenshots[lightboxIndex];

  useEffect(() => {
    setLightboxIndex(null);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
        return;
      }

      if (lightboxIndex !== null && screenshots.length > 1) {
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
        } else if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev + 1) % screenshots.length);
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, lightboxIndex, screenshots.length]);

  if (!project) return null;

  const handlePrevPhoto = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="status-badge">{project.status}</span>
            <h3 id="modal-project-title" className="modal-title">
              {project.title}
            </h3>
            <p className="modal-role">
              {project.role} • {project.date}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <p className="modal-details">{project.details}</p>

        <div className="stack-list">
          {project.stack.map((tech) => (
            <span key={tech} className="stack-chip">
              {tech}
            </span>
          ))}
        </div>

        {screenshots.length > 0 && (
          <div className="modal-gallery">
            {screenshots.map((shot, idx) => (
              <figure key={shot.src} className="gallery-item">
                <button
                  type="button"
                  className="gallery-trigger"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${shot.alt || `screenshot ${idx + 1}`} full size`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="gallery-img"
                  />
                  <span className="gallery-zoom-hint" aria-hidden="true">
                    <ZoomIn size={14} />
                    <span>View</span>
                  </span>
                </button>
              </figure>
            ))}
          </div>
        )}

        {project.liveUrl && (
          <div className="modal-footer">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>Visit Project Site</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {isLightboxOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex(null);
          }}
        >
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-topbar">
              <span className="lightbox-counter">
                {lightboxIndex + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-media-row">
              {screenshots.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={handlePrevPhoto}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                src={screenshots[lightboxIndex].src}
                alt={screenshots[lightboxIndex].alt}
                className="lightbox-img"
              />

              {screenshots.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={handleNextPhoto}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            {screenshots[lightboxIndex].alt && (
              <p className="lightbox-caption">{screenshots[lightboxIndex].alt}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
