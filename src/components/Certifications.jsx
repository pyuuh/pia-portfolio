import { ShieldCheck, Trophy } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Certifications.css';

export function Certifications({ certifications }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="certifications" className="section section-blush">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="oval-label">CREDENTIALS</span>
          <h2 className="section-title">
            Certifications &amp; <span className="accent">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Verified technical certifications, hackathon recognition, and academic honors.
          </p>
        </div>

        <div className="certs-grid">
          {certifications.map((item) => {
            const isAchievement = item.type !== 'Certification';
            const Icon = isAchievement ? Trophy : ShieldCheck;

            return (
              <article key={item.title} className="sticker-card cert-card">
                <div className="cert-top">
                  <span className={`cert-type ${isAchievement ? 'is-award' : ''}`}>
                    <Icon size={14} aria-hidden="true" />
                    <span>{item.type}</span>
                  </span>
                  <span className="cert-date">{item.date}</span>
                </div>
                <h3 className="cert-title">{item.title}</h3>
                <p className="cert-issuer">{item.issuer}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
