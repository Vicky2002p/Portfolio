'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function BackToTop() {
  const { deep } = useScrollProgress();

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      className={`to-top ${deep ? 'is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={deep ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
