import { Link } from 'react-router-dom';
import { NAV, CONTACT } from '../site.js';

export default function Footer() {
  return (
    <footer data-dark="">
      <div className="wrap">
        <div>
          <svg className="logo" role="img" aria-label="H2 Crew"><use href="#logo" /></svg>
          <p style={{ margin: '14px 0 18px', maxWidth: 340 }}>H-2B seasonal workforce from abroad, turnkey.</p>
          <span className="part">Part of Corvell Immigration</span>
        </div>
        <div>
          <h3>Pages</h3>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <p><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
          <p style={{ overflowWrap: 'anywhere' }}><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        </div>
      </div>
      <div className="legal">
        <span>H2 Crew is part of Corvell Immigration.</span>
        <span>© {new Date().getFullYear()} H2 Crew</span>
      </div>
    </footer>
  );
}
