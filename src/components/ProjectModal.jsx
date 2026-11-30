import { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, ZoomIn } from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const screenshots = project?.screenshots || [];

  useEffect(() => {
    setLightboxIndex(null);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && lightboxIndex === null) {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, lightboxIndex]);

  if (!project) return null;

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

        {project.details.split('\n\n').map((para, idx) => (
          <p key={idx} className="modal-details">
            {para}
          </p>
        ))}

        {project.contribution && (
          <div className="modal-subsection">
            <h4 className="modal-subhead">My Contribution</h4>
            <p className="modal-details">{project.contribution}</p>
          </div>
        )}

        {project.features?.length > 0 && (
          <div className="modal-subsection">
            <h4 className="modal-subhead">Key Features</h4>
            <ul className="modal-features-list">
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>
        )}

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

      <ImageLightbox
        images={screenshots}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
