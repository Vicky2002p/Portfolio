'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { featuredWork } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

/**
 * One row of the work index. On wide screens the screenshot lives in the
 * sticky panel; on narrow screens each row carries its own thumbnail so the
 * work is always visible without hovering.
 */
function WorkRow({
  index,
  item,
  onFocus,
}: {
  index: number;
  item: (typeof featuredWork)[number];
  onFocus: (index: number) => void;
}) {
  const thumbRef = useReveal<HTMLSpanElement>(0.15);

  return (
    <>
      <a
        className="work-row"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        data-index={index}
        onMouseEnter={() => onFocus(index)}
        onFocus={() => onFocus(index)}
      >
        <span className="work-row__no">{String(index + 1).padStart(2, '0')}</span>
        <span className="work-row__title">{item.title}</span>
        <span className="work-row__stack soft">{item.stack}</span>
        <span className="work-row__arrow" aria-hidden="true">
          ↗
        </span>

        <span ref={thumbRef} className="work-row__thumb reveal">
          <Image
            src={item.image}
            alt={`${item.title} screenshot`}
            width={1200}
            height={675}
            sizes="(max-width: 900px) 92vw, 1px"
          />
        </span>
      </a>
      <hr className="rule work-list__rule" />
    </>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const focus = useCallback((index: number) => setActive(index), []);

  // With no pointer involved (touch, or just scrolling past), keep the sticky
  // panel in sync with whichever row is nearest the middle of the screen.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    let frame = 0;
    const read = () => {
      frame = 0;
      const rows = Array.from(list.querySelectorAll<HTMLElement>('.work-row'));
      if (!rows.length) return;

      const middle = window.innerHeight / 2;
      let best = 0;
      let bestDistance = Infinity;

      rows.forEach((row, i) => {
        const box = row.getBoundingClientRect();
        const distance = Math.abs(box.top + box.height / 2 - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section aria-labelledby="work">
      <SectionHeading number="01" id="work">
        Selected <span className="display-italic">work</span>
      </SectionHeading>

      <div className="work">
        <div className="work__list" ref={listRef}>
          <hr className="rule work-list__rule" />
          {featuredWork.map((item, i) => (
            <WorkRow key={item.key} index={i} item={item} onFocus={focus} />
          ))}
        </div>

        {/* Sticky screenshot panel — desktop only; rows carry thumbnails otherwise. */}
        <aside className="work__media" aria-hidden="true">
          <div className="work__frame">
            {featuredWork.map((item, i) => (
              <Image
                key={item.key}
                src={item.image}
                alt=""
                width={1200}
                height={675}
                sizes="(max-width: 900px) 1px, 40vw"
                className={i === active ? 'is-active' : ''}
              />
            ))}
            <span className="work__counter">
              {String(active + 1).padStart(2, '0')} / {String(featuredWork.length).padStart(2, '0')}
            </span>
          </div>
        </aside>
      </div>

      <Reveal className="work__note gutter soft">
        Every project links to its live site or source. More on{' '}
        <a className="inline-link" href="https://github.com/vicky2002p" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </Reveal>
    </section>
  );
}
