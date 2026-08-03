'use client';

import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';
export const THEME_KEY = 'vp-theme';

/**
 * Runs before first paint so a returning visitor never sees a flash of
 * the wrong theme. Kept as a string because it ships in <head>.
 *
 * It also marks the document as script-enabled: the scroll-reveal styles
 * hide their content until observed, so without this class (JS blocked,
 * or a script error) the page must render fully visible instead.
 */
export const themeInitScript = `
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    // Cream light is the site's signature, so it is the default for every
    // first-time visitor. Only a visitor's own toggle choice overrides it.
    root.dataset.theme = localStorage.getItem('${THEME_KEY}') || 'light';
  } catch (e) {
    root.dataset.theme = 'light';
  }
})();
`;

/**
 * The <html data-theme> attribute is the source of truth. The head script
 * sets it before React ever runs. Subscribing to it keeps the button label
 * in sync without duplicating the value into component state.
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

const getTheme = (): Theme =>
  (document.documentElement.dataset.theme as Theme | undefined) ?? 'light';

/** Server render has no DOM; the head script corrects this before paint. */
const getServerTheme = (): Theme => 'light';

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  const toggle = () => {
    // Read the live attribute rather than the last rendered value: the
    // subscription re-renders asynchronously, so back-to-back clicks would
    // otherwise both compute the same "next" theme.
    const next: Theme = getTheme() === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing, so the choice just won't persist.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
    </button>
  );
}
