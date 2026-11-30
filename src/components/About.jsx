import { useState } from 'react';
import { GraduationCap, MapPin, Award, ZoomIn } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageLightbox } from './ImageLightbox';
import './About.css';

const icons = [GraduationCap, MapPin, Award];

export function About({ about, profile }) {
  const [ref, isVisible] = useRevealOnScroll();
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  return (
    <section id="about" className="section section-blush">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="about-top-split">
          <div className="about-top-main">
            <div className="about-header-row">
              <div>
                <span className="oval-label">{about.hudLabel}</span>
                <h2 className="section-title">
                  About <span className="accent">Pia</span>
                </h2>
              </div>

              <div className="about-meta-row">
                <span className="meta-sticker meta-yellow">Seeking: {profile.seeking}</span>
                <span className="meta-sticker meta-blue">Graduating: {profile.expectedGraduation}</span>
              </div>
            </div>

            <p className="about-intro-text">
              {about.introBefore}
              {about.introHighlight}
              {about.introAfter}
            </p>
          </div>

          <button
            type="button"
            className="sticker-card about-photo-card"
            onClick={() => setIsPhotoOpen(true)}
            aria-label={`Zoom ${profile.name} photo`}
          >
            <img
              src="/about-photo.jpg"
              alt={`${profile.name}`}
              className="about-photo-img"
              loading="lazy"
            />
            <span className="about-photo-zoom" aria-hidden="true">
              <ZoomIn size={13} />
              <span>Zoom</span>
            </span>
          </button>
        </div>

        <div className="about-stats-grid">
          {about.highlights.map((item, idx) => {
            const Icon = icons[idx] || GraduationCap;
            return (
              <article key={item.label} className="sticker-card about-stat-card">
                <div className="stat-header">
                  <span className="stat-icon-pill" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span className="stat-label">{item.label}</span>
                </div>
                <p className="stat-value">{item.value}</p>
                <p className="stat-sub">{item.sub}</p>
              </article>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        images={[{ src: '/about-photo.jpg', alt: `${profile.name} — About Me` }]}
        initialIndex={isPhotoOpen ? 0 : null}
        onClose={() => setIsPhotoOpen(false)}
      />
    </section>
  );
}
