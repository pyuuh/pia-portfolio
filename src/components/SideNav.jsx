import './SideNav.css';

export function SideNav({ sections, activeId }) {
  const handleDotClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav className="side-nav" aria-label="Section navigation">
      <ul className="side-nav-list">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id} className="side-nav-item">
              <a
                href={`#${section.id}`}
                className={`side-nav-link ${isActive ? 'is-active' : ''}`}
                aria-label={`Jump to ${section.label} section`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleDotClick(e, section.id)}
              >
                <span className="side-nav-pill">{section.label}</span>
                <span className="side-nav-dot" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
