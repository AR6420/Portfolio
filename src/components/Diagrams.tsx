import { ARC, HYDRA } from '@/lib/content';

/** 125 columns by 40 rows: one dot for each of a day's 5,000 requests. */
export function RequestField() {
  return (
    <figure className="field">
      <svg
        viewBox="0 0 1250 400"
        role="img"
        aria-label="A grid of 5,000 dots, one for each request in a day."
      >
        <defs>
          <pattern id="dot" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="1250" height="400" fill="url(#dot)" />
      </svg>
      <figcaption>One day on the platform: 5,000 requests, one dot each.</figcaption>
    </figure>
  );
}

/** One main model, ten heads: seven on cheap models and three on mid-tier ones. */
export function HydraDiagram() {
  const heads = [
    ...HYDRA.fast.map((name) => ({ name, senior: false })),
    ...HYDRA.senior.map((name) => ({ name, senior: true })),
  ];
  return (
    <figure className="hydra">
      <svg
        viewBox="0 0 620 560"
        role="img"
        aria-label={`The main model hands work to ten heads. Seven fast ones: ${HYDRA.fast.join(', ')}. Three senior ones: ${HYDRA.senior.join(', ')}.`}
      >
        {heads.map((head, i) => {
          const y = 34 + i * 52 + (head.senior ? 20 : 0);
          return (
            <g key={head.name} fill={head.senior ? '#a68bff' : '#00e2ff'}>
              <path
                fill="none"
                stroke={head.senior ? '#a68bff' : '#00e2ff'}
                strokeWidth={head.senior ? 8 : 3}
                d={`M92 280C250 280 230 ${y} ${head.senior ? 384 : 390} ${y}`}
              />
              <circle cx={head.senior ? 400 : 402} cy={y} r={head.senior ? 16 : 11} />
              <text x="430" y={y + 8} fill="#ffffff" fontSize="25">
                {head.name}
              </text>
            </g>
          );
        })}
        <circle fill="#ffffff" cx="76" cy="280" r="62" />
        <text fontSize="23" fontWeight="640" fill="#0a0b10" x="76" y="276" textAnchor="middle">
          Main
        </text>
        <text fontSize="23" fontWeight="640" fill="#0a0b10" x="76" y="301" textAnchor="middle">
          model
        </text>
      </svg>
      <figcaption>
        <span className="key fast">Seven heads on cheap, fast models</span>
        <span className="key senior">Three heads on mid-tier models</span>
      </figcaption>
    </figure>
  );
}

/** A conversation, one bar per message, with the turn under test marked. */
export function TurnsDiagram() {
  const turns = [46, 62, 54, 70, 58, 78, 66];
  return (
    <div
      className="turns"
      role="img"
      aria-label="Seven messages in a conversation. The last one is marked as the one under test."
    >
      {turns.map((width, i) => (
        <span
          key={i}
          className={i % 2 ? 'reply' : undefined}
          data-test={i === turns.length - 1 ? '' : undefined}
          style={{ width: `${width}%` }}
        />
      ))}
      <p>The context shifts with every message.</p>
    </div>
  );
}

export function ArcLoop() {
  return (
    <ol className="loop">
      {ARC.steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}
