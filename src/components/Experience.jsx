import { useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Experience.css';

export function Experience({ experience }) {
  const [ref, isVisible] = useRevealOnScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = experience[activeIndex] || experience[0];

  return (
    <section id="experience" className="section section-mint">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="oval-label">RELEVANT EXPERIENCE</span>
          <h2 className="section-title">
            Leadership &amp; <span className="accent">Experience</span>
          </h2>
          <p className="section-subtitle">
            Select a role on the timeline to inspect the interactive highlight card.
          </p>
        </div>

        <div className="exp-interactive-grid">
          {/* Left: Interactive Preview Spotlight Card */}
          <aside className="sticker-card exp-spotlight" aria-live="polite">
            <div className="spotlight-inner">
              <span className="spotlight-tag">{current.previewTag}</span>
              <h3 className="spotlight-title">{current.previewTitle}</h3>

              {current.previewImage ? (
                <img
                  src={current.previewImage}
                  alt={current.previewTitle}
                  className="spotlight-photo"
                  loading="lazy"
                />
              ) : (
                <div className="spotlight-photo-placeholder">
                  <ImagePlus size={24} aria-hidden="true" />
                  <span>[TODO: add experience photo]</span>
                </div>
              )}

              <p className="spotlight-note">{current.previewNote}</p>

              <div className="spotlight-meta-box">
                <span className="spotlight-role">{current.role}</span>
                <span className="spotlight-period">{current.period}</span>
              </div>
            </div>

            <div className="spotlight-dots" role="tablist" aria-label="Experience spotlight switcher">
              {experience.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${item.role}`}
                  className={`spotlight-dot ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </aside>

          {/* Right: Interactive Timeline */}
          <div className="timeline">
            {experience.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article key={item.id} className="timeline-item">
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
                    onClick={() => setActiveIndex(idx)}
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
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
