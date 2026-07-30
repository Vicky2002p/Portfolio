'use client';

import { profile } from '@/data/profile';
import { useScrollProgress } from '@/hooks/useScrollProgress';

/**
 * Splits the accent word out of its line so it can be set in italic
 * display type without hard-coding the sentence in JSX.
 */
function HeadlineLine({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [before, after] = text.split(accent);
  return (
    <>
      {before}
      <span className="display-italic">{accent}</span>
      {after}
    </>
  );
}

export default function Hero() {
  const { scrolled } = useScrollProgress();

  return (
    <header id="top" className="hero gutter">
      <p className="hero__meta soft">
        {profile.role} · <b>{profile.company}</b> · {profile.location}
      </p>

      <h1 className="hero__title">
        {profile.headline.map((line, i) => (
          <span className="hero__line" key={line}>
            <span style={{ transitionDelay: `${i * 0.08}s` }}>
              <HeadlineLine
                text={line}
                accent={i === profile.headlineAccentIndex ? profile.headlineAccentWord : undefined}
              />
            </span>
          </span>
        ))}
      </h1>

      <p className="hero__lead soft">{profile.lead}</p>

      <span className={`scroll-hint ${scrolled ? 'is-hidden' : ''}`} aria-hidden="true">
        <span className="scroll-hint__arrow">↓</span> scroll to explore
      </span>
    </header>
  );
}
