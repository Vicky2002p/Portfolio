'use client';

import { useEffect } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

/**
 * Shifts the page background a few degrees cooler between the top and the
 * bottom of the document, so sections read as chapters without dividers.
 * Writes a single custom property; the paint itself stays in CSS.
 */
export default function ChapterTint() {
  const { progress } = useScrollProgress();

  useEffect(() => {
    document.documentElement.style.setProperty('--tint', progress.toFixed(3));
  }, [progress]);

  return null;
}
