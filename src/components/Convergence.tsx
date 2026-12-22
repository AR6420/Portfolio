import type { CSSProperties } from 'react';
import { ATTEMPT_LINES, VIEW } from '@/lib/convergence';

/** Every attempt at the same square wave. They appear one after another as the page scrolls. */
export default function Convergence() {
  return (
    <svg
      className="wave"
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Colored lines, each an attempt at the same square wave. The first are wild. The last matches it exactly."
    >
      {ATTEMPT_LINES.map((line, i) => (
        <path
          key={i}
          d={line.path}
          fill="none"
          stroke={line.color}
          style={{ '--i': i } as CSSProperties}
        />
      ))}
    </svg>
  );
}
