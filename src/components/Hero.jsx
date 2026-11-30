import { useState } from 'react';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';
import './Hero.css';

export function Hero({ profile, hero }) {
  const [showCat, setShowCat] = useState(false);
  const [isPortraitOpen, setIsPortraitOpen] = useState(false);

  return (
    <section id="hero" className="hero-banner-section">
      {/* Subtle floating geometric sticker shapes (desktop only) */}
      <svg className="hero-bg-shape shape-star" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 2 L24 15 L37 20 L24 25 L20 38 L16 25 L3 20 L16 15 Z" fill="#FFD452" stroke="#1B231E" strokeWidth="2" />
      </svg>
      <svg className="hero-bg-shape shape-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="16" fill="none" stroke="#F78FB3" strokeWidth="5" strokeDasharray="6 6" />
      </svg>
      <svg className="hero-bg-shape shape-squig" viewBox="0 0 64 24" aria-hidden="true">
        <path d="M4 16 Q14 4 24 16 T44 16 T60 12" fill="none" stroke="#74B9FF" strokeWidth="4" strokeLinecap="round" />
      </svg>

      <div className="container hero-split">
        {/* Left: Intro & Specialization Summary */}
        <div className="hero-left">
          <span
            className="hero-greeting-pill cat-greeting-trigger"
            tabIndex={0}
            onMouseEnter={() => setShowCat(true)}
            onMouseLeave={() => setShowCat(false)}
            onFocus={() => setShowCat(true)}
            onBlur={() => setShowCat(false)}
            aria-describedby="cat-sticker-popup"
          >
            {profile.greeting}
            {showCat && (
              <span id="cat-sticker-popup" className="cat-gif-popup" role="status">
                <img
                  src="/cat-peace.jpg"
                  alt="Cute cat waving hello"
                  className="cat-gif-img"
                />
              </span>
            )}
          </span>

          <h1 className="hero-role-heading">{profile.roleTitle}</h1>

          <p className="hero-location-line">
            <MapPin size={15} aria-hidden="true" />
            <span>{profile.locationBadge}</span>
          </p>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions">
            <a href={hero.ctaPrimary.href} className="btn btn-primary">
              <span>{hero.ctaPrimary.label}</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>

            <a href={hero.ctaResume.href} className="btn btn-secondary" download>
              <Download size={16} aria-hidden="true" />
              <span>{hero.ctaResume.label}</span>
            </a>

            <a href={hero.ctaContact.href} className="btn btn-outline">
              <Mail size={16} aria-hidden="true" />
              <span>{hero.ctaContact.label}</span>
            </a>
          </div>
        </div>

        {/* Right: Formal Photo in Sticker Frame */}
        <div className="hero-right">
          <button
            type="button"
            className="hero-photo-sticker hero-photo-btn"
            onClick={() => setIsPortraitOpen(true)}
            aria-label={`Zoom ${profile.name} portrait`}
          >
            <img
              src={profile.photoUrl}
              alt={`${profile.name} portrait`}
              className="hero-photo-img"
            />
            <span className="hero-photo-badge">{profile.photoBadge}</span>
          </button>
        </div>
      </div>

      {/* Checkerboard strip */}
      <div className="checker-strip" aria-hidden="true" />

      <ImageLightbox
        images={[{ src: profile.photoUrl, alt: `${profile.name} portrait` }]}
        initialIndex={isPortraitOpen ? 0 : null}
        onClose={() => setIsPortraitOpen(false)}
      />
    </section>
  );
}
