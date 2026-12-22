'use client';

import { useEffect, useRef } from 'react';
import { startCardGlow } from '@/lib/cardGlow';
import { startPrismField } from '@/lib/prismField';

export function PrismField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvas.current ? startPrismField(canvas.current) : undefined), []);
  return <canvas ref={canvas} aria-hidden="true" />;
}

export function CardGlow() {
  useEffect(startCardGlow, []);
  return null;
}
