'use client';

import { ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface SectionHeadingProps {
  /** Two-digit chapter number, e.g. "01". */
  number: string;
  /** Anchor target used by the nav. */
  id: string;
  children: ReactNode;
}

/** Numbered chapter heading that wipes in from the left. */
export default function SectionHeading({ number, id, children }: SectionHeadingProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div id={id} ref={ref} className="shead gutter scroll-mt-24">
      <span className="shead__no">{number}</span>
      <h2 className="shead__title">{children}</h2>
    </div>
  );
}
