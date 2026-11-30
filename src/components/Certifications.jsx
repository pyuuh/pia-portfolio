import { useMemo, useState } from 'react';
import { Eye, ShieldCheck, Trophy } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageLightbox } from './ImageLightbox';
import './Certifications.css';

export function Certifications({ certifications }) {
  const [ref, isVisible] = useRevealOnScroll();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const certImages = useMemo(
    () =>
      certifications
        .filter((item) => Boolean(item.image))
        .map((item) => ({
          src: item.image,
          alt: `${item.title} — ${item.issuer} (${item.date})`,
        })),
    [certifications]
  );

  const handleOpenCert = (imageSrc) => {
    const idx = certImages.findIndex((img) => img.src === imageSrc);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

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

                {item.image && (
                  <div className="cert-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleOpenCert(item.image)}
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        images={certImages}
        initialIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
