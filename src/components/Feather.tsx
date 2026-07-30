'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

/**
 * Keyframes the feather travels through as the page scrolls:
 * [scroll progress, x (0-1 of viewport), y (0-1), scale].
 *
 * The rest points are deliberately parked in the margins so the
 * feather never sits behind the headline or the contact details.
 */
const KEYFRAMES: ReadonlyArray<readonly [number, number, number, number]> = [
  [0.0, 0.85, 0.44, 0.82], // hero — high right
  [0.2, 0.9, 0.34, 0.5], // work — tucked into the corner
  [0.44, 0.1, 0.72, 0.58], // about — low left
  [0.68, 0.88, 0.5, 0.5], // experience — right again
  [1.0, 0.84, 0.3, 0.62], // contact — upper right, clear of the email
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Interpolate the keyframe track at a given scroll progress. */
function frameAt(p: number): [number, number, number] {
  let i = 0;
  while (i < KEYFRAMES.length - 2 && p > KEYFRAMES[i + 1][0]) i++;

  const [p0, ...from] = KEYFRAMES[i];
  const [p1, ...to] = KEYFRAMES[i + 1];
  const raw = (p - p0) / (p1 - p0);
  const t = Math.min(1, Math.max(0, raw));
  const eased = t * t * (3 - 2 * t); // smoothstep

  return [
    lerp(from[0], to[0], eased),
    lerp(from[1], to[1], eased),
    lerp(from[2], to[2], eased),
  ];
}

/**
 * The peacock feather that travels and spins with the scroll —
 * the site's one piece of theatre. Runs entirely on transforms in a
 * rAF loop, so it never re-renders React or touches layout.
 */
export default function Feather() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let drift = 0;

    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const place = () => {
      const [fx, fy, scale] = frameAt(progress());
      const x = fx * window.innerWidth - wrap.offsetWidth / 2;
      const y = fy * window.innerHeight - wrap.offsetHeight / 2;

      if (reduced) {
        wrap.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        return;
      }

      // Spin tied to scroll, plus a slow idle drift so it stays alive at rest.
      const rotY = progress() * 780 + Math.sin(drift) * 6;
      const rotZ = Math.sin(progress() * Math.PI * 2) * 10 + Math.sin(drift * 0.7) * 2;
      const rotX = 6 + Math.sin(progress() * Math.PI) * 8;

      wrap.style.transform =
        `translate3d(${x}px, ${y}px, 0) perspective(1100px) ` +
        `rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`;
    };

    if (reduced) {
      place();
      window.addEventListener('scroll', place, { passive: true });
      window.addEventListener('resize', place, { passive: true });
      return () => {
        window.removeEventListener('scroll', place);
        window.removeEventListener('resize', place);
      };
    }

    const loop = () => {
      drift += 0.012;
      place();
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={wrapRef} className="feather" aria-hidden="true">
      <Image
        src="/images/feather.webp"
        alt=""
        width={1252}
        height={1252}
        priority
        sizes="(max-width: 900px) 70vw, 58vh"
      />
    </div>
  );
}
