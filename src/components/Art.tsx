/** One small drawing per project. Each says what the project does without more text. */

const STOPS = ['#00f0ff', '#4060ff', '#8040ff', '#c020e0', '#ff2080'];

function Prism({ id, width }: { id: string; width: number }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2="0">
      {STOPS.map((color, i) => (
        <stop key={color} offset={i / (STOPS.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  );
}

/** The platform as stacked plates, like the layers of a chip package. */
export function PlatformArt() {
  const plates = ['Engineers', 'AI agents', 'Design tools', 'Local models'];
  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-label="Four stacked layers: engineers, AI agents, design tools and local models."
    >
      <defs>
        <Prism id="plates" width={300} />
      </defs>
      {plates
        .map((label, i) => ({ label, y: 62 + i * 46 }))
        .reverse()
        .map(({ label, y }) => (
          <g key={label}>
            <path
              d={`M150 ${y - 50} 270 ${y} 150 ${y + 50} 30 ${y}Z`}
              fill="#0b0b12"
              fillOpacity="0.86"
              stroke="url(#plates)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d={`M278 ${y}H300`} stroke="#6b6b78" strokeWidth="1.5" />
            <text x="310" y={y + 7} fontSize="20" fill="#d6d6de">
              {label}
            </text>
          </g>
        ))}
    </svg>
  );
}

/** Plan, ten agents draft, check, and redo what falls short. */
export function HydraArt() {
  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-label="A main model plans, ten agents draft, and the main model checks the drafts and redoes weak ones."
    >
      <defs>
        <Prism id="necks" width={480} />
      </defs>
      {Array.from({ length: 10 }, (_, i) => {
        const y = 18 + i * 20;
        return (
          <g key={i} stroke="url(#necks)" fill="none">
            <path
              strokeWidth={i > 6 ? 3.5 : 1.75}
              d={`M60 108C150 108 150 ${y} 240 ${y}S330 108 420 108`}
            />
            <circle cx="240" cy={y} r={i > 6 ? 7 : 5} fill="#ffffff" stroke="none" />
          </g>
        );
      })}
      <path
        d="M420 158C420 232 330 238 240 238S60 232 60 164"
        fill="none"
        stroke="#8c8c99"
        strokeWidth="2"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <path
        d="M52 174 60 163 68 174"
        fill="none"
        stroke="#8c8c99"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {[
        { x: 60, label: 'Plan' },
        { x: 420, label: 'Check' },
      ].map(({ x, label }) => (
        <g key={label}>
          <circle cx={x} cy="108" r="44" fill="#0b0b12" stroke="url(#necks)" strokeWidth="2" />
          <text x={x} y="115" fontSize="20" fontWeight="600" fill="#ffffff" textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      <rect x="205" y="224" width="70" height="28" fill="#08080c" />
      <text x="240" y="244" fontSize="20" fill="#d6d6de" textAnchor="middle">
        Redo
      </text>
    </svg>
  );
}

/** A filter that stops most lines and lets two through. */
export function FilterArt() {
  const lines = Array.from({ length: 9 }, (_, i) => ({
    y: 30 + i * 25,
    through: i === 2 || i === 6,
  }));
  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-label="Nine lines reach a filter. Seven stop there and two get through."
    >
      <defs>
        <Prism id="paths" width={480} />
      </defs>
      {lines.map(({ y, through }) => (
        <g key={y}>
          <path
            d={`M20 ${y}H${through ? 460 : 236}`}
            stroke={through ? 'url(#paths)' : '#4a4a57'}
            strokeWidth={through ? 3.5 : 1.75}
          />
          {through ? (
            <circle cx="460" cy={y} r="7" fill="#ff2080" />
          ) : (
            <path
              d={`M246 ${y - 9}V${y + 9}`}
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Twenty simulated people around one message. */
export function CrowdArt() {
  const people = Array.from({ length: 20 }, (_, i) => {
    const inner = i % 2 === 0;
    const angle = (i / 20) * Math.PI * 2;
    const [rx, ry] = inner ? [120, 66] : [205, 108];
    return {
      x: Math.round(240 + rx * Math.cos(angle)),
      y: Math.round(130 + ry * Math.sin(angle)),
      r: inner ? 7 : 9,
    };
  });
  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-label="Twenty simulated people arranged around one message."
    >
      <defs>
        <Prism id="crowd" width={480} />
      </defs>
      {people.map(({ x, y }) => (
        <path
          key={`${x}-${y}`}
          d={`M240 130 ${x} ${y}`}
          stroke="url(#crowd)"
          strokeWidth="1.25"
          opacity="0.55"
        />
      ))}
      {people.map(({ x, y, r }) => (
        <circle
          key={`${x},${y}`}
          cx={x}
          cy={y}
          r={r}
          fill="#0b0b12"
          stroke="url(#crowd)"
          strokeWidth="2.5"
        />
      ))}
      <circle cx="240" cy="130" r="17" fill="#ffffff" />
    </svg>
  );
}
