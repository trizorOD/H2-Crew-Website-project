import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title === 'Services' ? 'H2 Crew — Seasonal crews from abroad. Turnkey.' : `${title} — H2 Crew`;
  }, [title]);
}
