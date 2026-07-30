'use client';

import { ElementType, ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface RevealProps {
  children?: ReactNode;
  className?: string;
  /** Render as something other than a div (e.g. "hr", "p", "li"). */
  as?: ElementType;
  threshold?: number;
}

/**
 * Wraps anything that should animate in on first scroll into view.
 * Used by every section so the entrance behaviour is defined once.
 */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  threshold,
}: RevealProps) {
  const ref = useReveal<HTMLElement>(threshold);
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </Tag>
  );
}
