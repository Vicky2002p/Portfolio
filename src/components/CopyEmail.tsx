'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Copies the address to the clipboard. Falls back to a hidden textarea for
 * browsers without the async clipboard API (or non-secure contexts).
 */
async function copyToClipboard(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Permission denied or unavailable, so fall through to the legacy path.
  }

  try {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
}

/** Highlights the printed address so a manual copy is one keystroke away. */
function selectEmailOnPage() {
  const target = document.querySelector('[data-email-text]');
  if (!target) return;

  const range = document.createRange();
  range.selectNodeContents(target);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

/**
 * Sits beside the mailto link so a visitor with no mail client configured
 * can still take the address away in one click.
 */
export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(email);

    // If the browser refuses the clipboard, select the address on the page so
    // the "press ⌘C" hint is actually actionable.
    if (!ok) selectEmailOnPage();

    setState(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2200);
  };

  const label =
    state === 'copied' ? 'Copied ✓' : state === 'failed' ? 'Press ⌘C to copy' : 'Copy address';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`copy-email ${state === 'copied' ? 'is-copied' : ''}`}
    >
      <span aria-hidden="true">{label}</span>
      {/* Announced to screen readers only when the state actually changes. */}
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? `${email} copied to clipboard` : ''}
      </span>
    </button>
  );
}
