const R = 200;
const C = 260;

const parallels = [-150, -100, -50, 0, 50, 100, 150].map((off) => {
  const rx = Math.sqrt(R * R - off * off);
  return { cy: C + off, rx, ry: rx * 0.12 };
});

const meridians = [40, 95, 145, 185];

const home = { x: 236, y: 296 };
const nodes = [
  { x: 112, y: 182 },
  { x: 214, y: 112 },
  { x: 352, y: 150 },
  { x: 420, y: 238 },
  { x: 384, y: 360 },
  { x: 138, y: 356 },
];

function arc(to: { x: number; y: number }) {
  const mx = (home.x + to.x) / 2;
  const my = (home.y + to.y) / 2;
  const dx = mx - C;
  const dy = my - C;
  const len = Math.hypot(dx, dy) || 1;
  const lift = 70;
  const cx = mx + (dx / len) * lift;
  const cy = my + (dy / len) * lift - 30;
  return `M${home.x} ${home.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
}

export function Globe() {
  return (
    <svg viewBox="0 0 520 520" className="h-full w-full" role="img" aria-label="Globe with routes connecting Bamenda, Cameroon to markets around the world">
      <defs>
        <radialGradient id="globe-fill" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#2a4f80" />
          <stop offset="55%" stopColor="#163056" />
          <stop offset="100%" stopColor="#0b1a30" />
        </radialGradient>
        <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="#c8963e" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#c8963e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arc-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ebd09a" />
          <stop offset="100%" stopColor="#c8963e" />
        </linearGradient>
        <clipPath id="globe-clip">
          <circle cx={C} cy={C} r={R} />
        </clipPath>
      </defs>

      <circle cx={C} cy={C} r={250} fill="url(#globe-glow)" />

      <g className="origin-center animate-spin-slow" style={{ transformOrigin: "260px 260px" }}>
        <circle cx={C} cy={C} r={238} fill="none" stroke="#c8963e" strokeOpacity="0.35" strokeDasharray="2 10" />
      </g>

      <circle cx={C} cy={C} r={R} fill="url(#globe-fill)" />

      <g clipPath="url(#globe-clip)" fill="none" stroke="#7d9cc6" strokeOpacity="0.22" strokeWidth="1">
        {parallels.map((p) => (
          <ellipse key={p.cy} cx={C} cy={p.cy} rx={p.rx} ry={p.ry} />
        ))}
        {meridians.map((rx) => (
          <ellipse key={rx} cx={C} cy={C} rx={rx} ry={R} />
        ))}
        <line x1={C} y1={C - R} x2={C} y2={C + R} />
      </g>

      {/* Light edge */}
      <circle cx={C} cy={C} r={R} fill="none" stroke="#d6a54f" strokeOpacity="0.55" strokeWidth="1.5" />
      <path d={`M${C - R + 18} ${C - 70} A ${R} ${R} 0 0 1 ${C + 40} ${C - R + 4}`} fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />

      {/* Routes */}
      <g fill="none" strokeLinecap="round">
        {nodes.map((n, i) => (
          <g key={i}>
            <path d={arc(n)} stroke="#c8963e" strokeOpacity="0.25" strokeWidth="1.5" />
            <path
              d={arc(n)}
              stroke="url(#arc-grad)"
              strokeWidth="2"
              strokeDasharray="6 14"
              className="animate-dash"
              style={{ animationDelay: `${i * -0.9}s` }}
            />
          </g>
        ))}
      </g>

      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="9" fill="#c8963e" fillOpacity="0.15" />
          <circle cx={n.x} cy={n.y} r="3.5" fill="#ebd09a" />
        </g>
      ))}

      {/* Home: Bamenda */}
      <g>
        <circle cx={home.x} cy={home.y} r="8" fill="#d6a54f" className="animate-pulse-dot" style={{ transformOrigin: `${home.x}px ${home.y}px` }} />
        <circle cx={home.x} cy={home.y} r="8" fill="#d6a54f" stroke="#0b1a30" strokeWidth="3" />
        <g transform={`translate(${home.x - 62} ${home.y + 20})`}>
          <rect width="124" height="34" rx="17" fill="#0b1a30" stroke="#d6a54f" strokeOpacity="0.6" />
          <text x="62" y="22" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
            Bamenda, CM
          </text>
        </g>
      </g>
    </svg>
  );
}
