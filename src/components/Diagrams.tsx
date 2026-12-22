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

/** A small schematic: a chip, its passives and the nets between them. */
export function SchematicDiagram() {
  return (
    <svg
      className="schematic"
      viewBox="0 0 520 220"
      role="img"
      aria-label="A small circuit schematic: one chip wired to a resistor, a capacitor and an LED."
    >
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 60H86M134 60H200M20 160H200M80 160V146M80 134V60M320 60H396M424 60H500V160H320" />
        <path d="M200 110H168V196H352V110H320" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
        <path d="M86 60l4-10 8 20 8-20 8 20 8-20 8 20 4-10" />
        <path d="M64 134h32M64 146h32" />
        <path d="M396 44l28 16-28 16zM424 44v32M404 34l8-14M418 36l8-14" />
        <rect x="200" y="30" width="120" height="156" rx="4" />
      </g>
      <g fill="currentColor">
        <circle cx="80" cy="60" r="5" />
        <circle cx="80" cy="160" r="5" />
      </g>
      <g fill="currentColor" fontSize="20" fontWeight="600">
        <text x="260" y="115" textAnchor="middle">
          U1
        </text>
        <text x="98" y="38">
          R1
        </text>
        <text x="106" y="147">
          C1
        </text>
        <text x="434" y="38">
          D1
        </text>
      </g>
    </svg>
  );
}
