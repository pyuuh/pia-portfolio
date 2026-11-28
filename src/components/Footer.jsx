import { ArrowUp } from 'lucide-react';
import './Footer.css';

export function Footer({ name }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#hero" className="pia-wordmark" aria-label="pia.dev back to top">
          <span className="wm-bracket">&lt;</span>
          <span className="wm-pia">pia</span>
          <span className="wm-dev">.dev</span>
          <span className="wm-bracket">/&gt;</span>
        </a>

        <p className="footer-copy">
          {name} • USTP CDO • <span className="footer-accent">Portfolio</span>
        </p>

        <a href="#hero" className="btn btn-primary btn-sm">
          <ArrowUp size={14} aria-hidden="true" />
          <span>Top</span>
        </a>
      </div>
    </footer>
  );
}
