import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <main>
      <section className="band" style={{ textAlign: 'center' }}>
        <div className="wrap">
          <span className="kick">404</span>
          <h1 style={{ fontSize: 'clamp(36px,6vw,64px)' }}>This page took the day off.</h1>
          <p style={{ margin: '18px auto 28px', maxWidth: 520, color: 'var(--muted)' }}>
            The page you're looking for doesn't exist. Let's get you back on track.
          </p>
          <Link className="btn dark" to="/">
            Go to Services
          </Link>
        </div>
      </section>
    </main>
  );
}
