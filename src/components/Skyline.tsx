interface Tower {
  /** Horizontal centre in viewBox units. */
  x: number;
  /** Width of the drum. */
  w: number;
  /** Height of the body from the baseline. */
  body: number;
  /** Height of the onion dome. */
  dome: number;
  /** Draw an orthodox cross above the dome. */
  cross?: boolean;
  /** Draw a spire instead of a dome. */
  spire?: boolean;
}

const BASE = 300;

const TOWERS: Tower[] = [
  { x: 96, w: 40, body: 78, dome: 30, cross: true },
  { x: 168, w: 26, body: 52, dome: 20 },
  { x: 250, w: 58, body: 122, dome: 44, cross: true },
  { x: 322, w: 30, body: 62, dome: 24 },
  { x: 428, w: 34, body: 168, dome: 26, spire: true, cross: true },
  { x: 560, w: 30, body: 70, dome: 24 },
  { x: 700, w: 82, body: 150, dome: 62, cross: true },
  { x: 800, w: 34, body: 92, dome: 28 },
  { x: 612, w: 34, body: 92, dome: 28 },
  { x: 918, w: 46, body: 196, dome: 30, spire: true, cross: true },
  { x: 1046, w: 30, body: 66, dome: 24 },
  { x: 1148, w: 62, body: 116, dome: 48, cross: true },
  { x: 1236, w: 28, body: 58, dome: 22 },
  { x: 1348, w: 38, body: 88, dome: 30, cross: true },
];

function domePath(t: Tower): string {
  const top = BASE - t.body;
  const half = t.w / 2;
  const peak = top - t.dome;
  const tip = peak - t.w * 0.16;
  return [
    `M ${t.x - half} ${top}`,
    `C ${t.x - half - t.w * 0.3} ${top - t.dome * 0.42}`,
    `${t.x - t.w * 0.3} ${peak}`,
    `${t.x} ${tip}`,
    `C ${t.x + t.w * 0.3} ${peak}`,
    `${t.x + half + t.w * 0.3} ${top - t.dome * 0.42}`,
    `${t.x + half} ${top}`,
    "Z",
  ].join(" ");
}

function spirePath(t: Tower): string {
  const top = BASE - t.body;
  const half = t.w / 2;
  return `M ${t.x - half} ${top} L ${t.x} ${top - t.dome * 2.4} L ${t.x + half} ${top} Z`;
}

/**
 * A faint skyline of onion domes and spires — the city behind the fog.
 * Purely decorative.
 */
export default function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id="skyline-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <g fill="url(#skyline-fade)">
        <rect x="0" y="262" width="1440" height="40" />
        {TOWERS.map((t, i) => {
          const top = BASE - t.body;
          const half = t.w / 2;
          const capTop = t.spire ? top - t.dome * 2.4 : top - t.dome - t.w * 0.16;
          return (
            <g key={i}>
              <rect x={t.x - half} y={top} width={t.w} height={t.body} />
              <path d={t.spire ? spirePath(t) : domePath(t)} />
              {t.cross ? (
                <g
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeOpacity={0.4}
                  fill="none"
                >
                  <line x1={t.x} y1={capTop} x2={t.x} y2={capTop - 16} />
                  <line x1={t.x - 5} y1={capTop - 11} x2={t.x + 5} y2={capTop - 11} />
                  <line x1={t.x - 4} y1={capTop - 4} x2={t.x + 4} y2={capTop - 6} />
                </g>
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
