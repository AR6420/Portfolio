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

/** The main model plans, ten cheaper agents draft, and the main model checks their work. */
export function HydraDiagram() {
  const cheap = '#00e2ff';
  const mid = '#a68bff';
  const agents = [
    ...Array.from({ length: HYDRA.cheap.count }, () => ({ color: cheap, width: 3, radius: 9 })),
    ...Array.from({ length: HYDRA.mid.count }, () => ({ color: mid, width: 7, radius: 14 })),
  ];
  return (
    <figure className="hydra">
      <svg
        viewBox="0 0 620 440"
        role="img"
        aria-label="The main model plans and hands work to ten agents. Their drafts come back to the main model, which checks them and redoes anything that isn’t good enough."
      >
        {agents.map((agent, i) => {
          const y = 20 + i * 32 + Math.max(0, i - HYDRA.cheap.count + 1) * 8;
          return (
            <g key={i}>
              <path
                fill="none"
                stroke={agent.color}
                strokeWidth={agent.width}
                d={`M70 190C190 190 190 ${y} 310 ${y}S430 190 550 190`}
              />
              <circle fill={agent.color} cx="310" cy={y} r={agent.radius} />
            </g>
          );
        })}
        <path
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeDasharray="3 8"
          strokeLinecap="round"
          d="M550 256C550 400 470 408 310 408S70 400 70 268"
        />
        <path
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          d="M59 281 70 266 81 281"
        />
        {[
          { x: 70, label: 'Plan' },
          { x: 550, label: 'Check' },
        ].map(({ x, label }) => (
          <g key={label}>
            <circle fill="#ffffff" cx={x} cy="190" r="62" />
            <text x={x} y="198" fontSize="25" fontWeight="640" fill="#0a0b10" textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
        <rect x="160" y="390" width="300" height="38" fill="#0a0b10" />
        <text x="310" y="417" fontSize="24" fill="#ffffff" textAnchor="middle">
          Not good enough? Redo
        </text>
      </svg>
      <figcaption>
        <span className="key main">Your main model plans and checks</span>
        <span className="key">
          {HYDRA.cheap.count} agents on cheap models: {HYDRA.cheap.work}
        </span>
        <span className="key mid">
          {HYDRA.mid.count} on mid-tier models: {HYDRA.mid.work}
        </span>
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
      <p className="legend">
        <span className="before-key">Round one</span>
        <span className="after-key">Round two</span>
        <span className="fell-key">Round two, lower</span>
      </p>
      <p className="aside">{ARC.aside}</p>
      <figcaption>{ARC.caveat}</figcaption>
    </figure>
  );
}
