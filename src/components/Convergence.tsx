'use client';

import { useState, type CSSProperties } from 'react';
import { ATTEMPTS, ATTEMPT_LINES, VIEW } from '@/lib/convergence';
import { HERO } from '@/lib/content';

/** Draws every attempt. The slider steps back through them one at a time. */
export default function Convergence() {
  const [shown, setShown] = useState(ATTEMPTS);
  const [touched, setTouched] = useState(false);
  const settled = shown === ATTEMPTS;

  return (
    <div className="convergence">
      <svg
        viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label="Colored lines, each an attempt at the same square wave. The first are wild. The last matches it exactly."
        className={touched ? undefined : 'intro'}
      >
        {ATTEMPT_LINES.map((line, i) => (
          <path
            key={i}
            d={line.path}
            fill="none"
            stroke={line.color}
            className={
              i + 1 === shown
                ? 'current'
                : i + 1 < shown
                  ? undefined
                  : i + 1 === ATTEMPTS
                    ? 'goal'
                    : 'future'
            }
            style={{ '--i': i } as CSSProperties}
          />
        ))}
      </svg>
      <div className="wrap control">
        <p aria-live="polite">
          {HERO.early} {settled && HERO.settled}
        </p>
        <label htmlFor="iteration">{HERO.slider}</label>
        <input
          id="iteration"
          type="range"
          min={1}
          max={ATTEMPTS}
          value={shown}
          style={{ '--fill': `${((shown - 1) / (ATTEMPTS - 1)) * 100}%` } as CSSProperties}
          onChange={(event) => {
            setTouched(true);
            setShown(Number(event.target.value));
          }}
        />
        <output htmlFor="iteration">
          {shown} of {ATTEMPTS}
        </output>
      </div>
    </div>
  );
}
