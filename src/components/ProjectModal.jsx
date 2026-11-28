import { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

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

        <p className="modal-details">{project.details}</p>

        <div className="stack-list">
          {project.stack.map((tech) => (
            <span key={tech} className="stack-chip">
              {tech}
            </span>
          ))}
        </div>

        {project.screenshots?.length > 0 && (
          <div className="modal-gallery">
            {project.screenshots.map((shot) => (
              <figure key={shot.src} className="gallery-item">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="gallery-img"
                />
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
    </div>
  );
}
