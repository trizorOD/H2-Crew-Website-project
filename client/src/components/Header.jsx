import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV } from '../site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);
  // lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="hdr" className={`solid site-hdr${open ? ' is-open' : ''}`}>
      <div className="bar">
        <Link to="/" aria-label="H2 Crew home">
          <svg className="logo" role="img" aria-label="H2 Crew"><use href="#logo" /></svg>
        </Link>
        <button
          type="button"
          className="burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
        <nav id="main-nav" className="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
          <a className="nav-call" href={`tel:${'+1' + '7547042090'}`}>Call (754) 704-2090</a>
        </nav>
      </div>
    </header>
  );
}
