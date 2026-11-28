import { GraduationCap, MapPin, Award } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './About.css';

const icons = [GraduationCap, MapPin, Award];

export function About({ about, profile }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="about" className="section section-blush">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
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
    </section>
  );
}
