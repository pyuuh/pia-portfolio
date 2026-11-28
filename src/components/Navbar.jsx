import { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import './Navbar.css';

export function Navbar({ sections, activeId, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#hero" className="pia-wordmark" aria-label="pia.dev home">
          <span className="wm-bracket">&lt;</span>
          <span className="wm-pia">pia</span>
          <span className="wm-dev">.dev</span>
          <span className="wm-bracket">/&gt;</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`nav-pill ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar-controls">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-menu" className="mobile-drawer" aria-label="Mobile navigation">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={handleLinkClick}
              >
                <span className="mobile-hud">{section.hud}</span>
                <span>{section.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
