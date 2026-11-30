import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { TechLogo } from './TechLogo';
import './Skills.css';

export function Skills({ skills }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="skills" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="skills-header-row">
          <div className="section-header">
            <span className="oval-label">SKILLS</span>
            <h2 className="section-title">
              Skills &amp; <span className="accent">Toolbox</span>
            </h2>
            <p className="section-subtitle">
              Technologies, frameworks, and specializations I use across web, mobile, and IoT builds.
            </p>
          </div>

          <div className="skills-cute-sticker" aria-hidden="true">
            <img
              src="/skills-sticker.jpg"
              alt=""
              className="skills-cute-sticker-img"
              loading="lazy"
            />
          </div>
        </div>

        <div className="skills-bento">
          {skills.map((group) => {
            const isSpec = group.code === 'SPEC';
            return (
              <article
                key={group.category}
                className={`sticker-card skill-card ${isSpec ? 'skill-card-wide' : ''}`}
              >
                <div className="skill-card-head">
                  <h3 className="skill-category">{group.category}</h3>
                  <span className="skill-code">{group.code}</span>
                </div>

                <p className="skill-desc">{group.description}</p>

                {isSpec ? (
                  <div className="spec-pills">
                    {group.items.map((item) => (
                      <span key={item} className="spec-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="tech-logo-grid">
                    {group.items.map((item) => (
                      <TechLogo key={item} name={item} />
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
