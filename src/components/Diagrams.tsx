import { ARC, HYDRA, TESSOLVE } from '@/lib/content';

/** The platform as a cross-section: people on top, on-premises serving at the base. */
export function PlatformLayers() {
  const { ask, agents, tools, base } = TESSOLVE.layers;
  return (
    <ol className="layers" aria-label="How the platform is built, from top to bottom">
      <li className="ask">{ask}</li>
      <li className="agents">
        <ul aria-label="Agents">
          {agents.map((agent) => (
            <li key={agent}>{agent}</li>
          ))}
        </ul>
      </li>
      <li className="tools">{tools}</li>
      <li className="base">{base}</li>
    </ol>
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

const dollars = (value: number) => `$${value.toFixed(3)}`;

/** What one session cost, next to the same tokens sent to a single model. */
export function Receipt() {
  const { baseline, actual, caption } = HYDRA.receipt;
  return (
    <figure className="receipt">
      <dl>
        <dt>{baseline.label}</dt>
        <dd>
          <span className="bar" style={{ width: '100%' }} />
          <b>{dollars(baseline.total)}</b>
        </dd>
        <dt>{actual.label}</dt>
        <dd>
          <span
            className="bar parts"
            style={{ width: `${(actual.total / baseline.total) * 100}%` }}
          >
            {actual.parts.map((part) => (
              <i
                key={part.model}
                className={part.model.toLowerCase()}
                style={{ flexGrow: part.cost * 1000 }}
              />
            ))}
          </span>
          <b>{dollars(actual.total)}</b>
        </dd>
      </dl>
      <p className="parts-key">
        {actual.parts.map((part) => (
          <span key={part.model} className={part.model.toLowerCase()}>
            {part.model} {dollars(part.cost)}
          </span>
        ))}
      </p>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Each scenario's average score before and after one round of feedback. */
export function FeedbackChart() {
  return (
    <figure className="feedback">
      <h3>{ARC.finding}</h3>
      <ul>
        {ARC.results.map(({ scenario, before, after }) => (
          <li key={scenario} className={after < before ? 'fell' : undefined}>
            <span className="scenario">{scenario}</span>
            <span className="track" aria-hidden="true">
              <i
                className="change"
                style={{
                  left: `${Math.min(before, after)}%`,
                  width: `${Math.abs(after - before)}%`,
                }}
              />
              <i className="before" style={{ left: `${before}%` }} />
              <i className="after" style={{ left: `${after}%` }} />
            </span>
            <span className="scores">
              {before.toFixed(1)} to <b>{after.toFixed(1)}</b>
            </span>
          </li>
        ))}
      </ul>
      <figcaption>{ARC.caveat}</figcaption>
    </figure>
  );
}
