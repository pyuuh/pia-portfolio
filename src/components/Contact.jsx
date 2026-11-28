import { Mail, Github, Linkedin, Phone, MapPin } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Contact.css';

const iconMap = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  phone: Phone,
  location: MapPin,
};

export function Contact({ contact, profile }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="contact" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="sticker-card contact-showcase">
          {/* Left: Mini Avatar + Compact Circular/Pill Contact Shapes */}
          <div className="contact-left-cluster">
            <div className="contact-avatar-col">
              <div className="contact-mini-avatar">
                <img src={profile.photoUrl} alt={profile.name} />
              </div>
              <span className="contact-avatar-caption">{profile.name}</span>
            </div>

            <div className="contact-pills-col">
              <span className="oval-label">{contact.hudLabel}</span>
              <div className="contact-compact-list">
                {contact.items.map((item) => {
                  const Icon = iconMap[item.id] || Mail;
                  const isExternal = item.href?.startsWith('http');

                  return item.href ? (
                    <a
                      key={item.id}
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="contact-mini-pill"
                    >
                      <span className="contact-circle-icon" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                      <span className="contact-mini-text">{item.value}</span>
                    </a>
                  ) : (
                    <div key={item.id} className="contact-mini-pill is-static">
                      <span className="contact-circle-icon" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                      <span className="contact-mini-text">{item.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Bold Creative Display Lockup + Quote */}
          <div className="contact-right-lockup">
            <h2 className="contact-thankyou">{contact.heading}</h2>
            <blockquote className="contact-quote">{contact.quote}</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
