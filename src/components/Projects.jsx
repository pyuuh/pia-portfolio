import { ArrowUpRight, Eye } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Projects.css';

const cardTints = ['tint-yellow', 'tint-blue', 'tint-pink', 'tint-mint', 'tint-coral'];

export function Projects({ projects, onSelectProject }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="projects" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="oval-label">MY WORK</span>
          <h2 className="section-title">
            Featured <span className="accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            Click any project title or open Details &amp; Gallery to view all project screenshots.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className={`sticker-card project-card ${cardTints[idx % cardTints.length]}`}
            >
              <div className="project-top">
                <span className={`status-badge status-${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
                <span className="project-date">{project.date}</span>
              </div>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-title-link"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="project-title-link"
                  onClick={() => onSelectProject(project)}
                >
                  <span>{project.title}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              )}

              <p className="project-role">{project.role}</p>
              <p className="project-summary">{project.summary}</p>

              <div className="stack-list" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onSelectProject(project)}
                >
                  <Eye size={15} aria-hidden="true" />
                  <span>Details &amp; Gallery</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
