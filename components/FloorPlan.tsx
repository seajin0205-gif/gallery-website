import { artworks } from "@/data/artworks";
import { PLACEMENTS, ROOM } from "@/components/virtual-hall/types";

type FloorPlanProps = {
  currentSlug?: string;
};

/** SVG units: 1m = 20 units. Room 12 × 18 → 240 × 360 */
const SCALE = 20;
const PAD = 36;
const PAD_BOTTOM = 52;
const W = ROOM.width * SCALE;
const D = ROOM.depth * SCALE;
const VIEW_W = W + PAD * 2;
const VIEW_D = D + PAD + PAD_BOTTOM;

function toPlan(x: number, z: number) {
  // World: x ∈ [-w/2,w/2], z ∈ [-d/2,d/2]
  // SVG: origin top-left of room, +x right, +z down (north at top)
  const px = PAD + (x + ROOM.width / 2) * SCALE;
  const py = PAD + (z + ROOM.depth / 2) * SCALE;
  return { px, py };
}

const LABEL: Record<string, string> = {
  "ember-field": "01",
  "violet-impasto": "02",
  "verdant-interval": "03",
  "silver-aperture": "04",
  "gold-arc": "05",
  "bronze-ascent": "06",
};

export function FloorPlan({ currentSlug }: FloorPlanProps) {
  const titleBySlug = new Map(artworks.map((a) => [a.slug, a.title]));
  const kindBySlug = new Map(artworks.map((a) => [a.slug, a.kind]));

  return (
    <figure className="w-full">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_D}`}
        className="h-auto w-full max-w-xl text-ink"
        role="img"
        aria-label="AURA gallery floor plan — six works in a rectangular hall"
      >
        {/* Paper grain wash */}
        <rect
          x={0}
          y={0}
          width={VIEW_W}
          height={VIEW_D}
          fill="#f7f6f2"
        />

        {/* Room outline */}
        <rect
          x={PAD}
          y={PAD}
          width={W}
          height={D}
          fill="#efeee8"
          stroke="currentColor"
          strokeWidth={1.25}
          opacity={0.95}
        />

        {/* Window on south wall (+Z, bottom) */}
        <rect
          x={PAD + W / 2 - 32}
          y={PAD + D - 3}
          width={64}
          height={6}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          opacity={0.45}
        />
        <text
          x={PAD + W / 2}
          y={PAD + D + 16}
          textAnchor="middle"
          className="fill-current"
          style={{ fontSize: 9, letterSpacing: "0.12em", opacity: 0.45 }}
        >
          WINDOW
        </text>

        {/* Entry / north */}
        <text
          x={PAD + W / 2}
          y={PAD - 10}
          textAnchor="middle"
          className="fill-current"
          style={{ fontSize: 9, letterSpacing: "0.14em", opacity: 0.45 }}
        >
          ENTRY
        </text>
        <path
          d={`M ${PAD + W / 2 - 18} ${PAD} L ${PAD + W / 2} ${PAD + 14} L ${PAD + W / 2 + 18} ${PAD}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          opacity={0.35}
        />

        {/* Dimension ticks */}
        <g opacity={0.4} stroke="currentColor" strokeWidth={0.75}>
          <line x1={PAD} y1={PAD + D + 22} x2={PAD + W} y2={PAD + D + 22} />
          <line x1={PAD} y1={PAD + D + 18} x2={PAD} y2={PAD + D + 26} />
          <line
            x1={PAD + W}
            y1={PAD + D + 18}
            x2={PAD + W}
            y2={PAD + D + 26}
          />
        </g>
        <text
          x={PAD + W / 2}
          y={PAD + D + 36}
          textAnchor="middle"
          className="fill-current"
          style={{ fontSize: 9, letterSpacing: "0.08em", opacity: 0.5 }}
        >
          {ROOM.width} m
        </text>
        <g opacity={0.4} stroke="currentColor" strokeWidth={0.75}>
          <line x1={PAD - 18} y1={PAD} x2={PAD - 18} y2={PAD + D} />
          <line x1={PAD - 22} y1={PAD} x2={PAD - 14} y2={PAD} />
          <line x1={PAD - 22} y1={PAD + D} x2={PAD - 14} y2={PAD + D} />
        </g>
        <text
          x={PAD - 28}
          y={PAD + D / 2}
          textAnchor="middle"
          className="fill-current"
          style={{ fontSize: 9, letterSpacing: "0.08em", opacity: 0.5 }}
          transform={`rotate(-90 ${PAD - 28} ${PAD + D / 2})`}
        >
          {ROOM.depth} m
        </text>

        {/* Circulation path — soft dashed */}
        <path
          d={`M ${PAD + W / 2} ${PAD + 28}
              C ${PAD + W / 2 + 20} ${PAD + D * 0.28},
                ${PAD + W * 0.38} ${PAD + D * 0.45},
                ${PAD + W * 0.42} ${PAD + D * 0.55}
              S ${PAD + W * 0.55} ${PAD + D * 0.75},
                ${PAD + W / 2} ${PAD + D - 40}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={0.9}
          strokeDasharray="4 5"
          opacity={0.28}
        />

        {PLACEMENTS.map((p) => {
          const { px, py } = toPlan(p.position[0], p.position[2]);
          const kind = kindBySlug.get(p.slug);
          const title = titleBySlug.get(p.slug) ?? p.slug;
          const no = LABEL[p.slug] ?? "·";
          const current = p.slug === currentSlug;
          const isSculpture = kind === "sculpture";

          if (isSculpture) {
            return (
              <g key={p.slug}>
                <rect
                  x={px - 9}
                  y={py - 9}
                  width={18}
                  height={18}
                  fill={current ? "#8a7a5c" : "none"}
                  fillOpacity={current ? 0.18 : 0}
                  stroke="currentColor"
                  strokeWidth={current ? 1.4 : 1}
                  opacity={current ? 1 : 0.7}
                />
                <circle
                  cx={px}
                  cy={py}
                  r={3.2}
                  fill="currentColor"
                  opacity={0.75}
                />
                <text
                  x={px}
                  y={py - 14}
                  textAnchor="middle"
                  className="fill-current"
                  style={{
                    fontSize: 10,
                    fontWeight: current ? 600 : 400,
                    letterSpacing: "0.06em",
                  }}
                >
                  {no}
                </text>
                <title>{title}</title>
              </g>
            );
          }

          // Painting — thin mark parallel to wall
          const onLeft = p.position[0] < 0;
          const markW = 22;
          const markH = 5;
          const mx = onLeft ? px + 2 : px - markW - 2;
          const my = py - markH / 2;

          return (
            <g key={p.slug}>
              <rect
                x={mx}
                y={my}
                width={markW}
                height={markH}
                fill={current ? "#8a7a5c" : "currentColor"}
                fillOpacity={current ? 0.85 : 0.55}
                stroke="currentColor"
                strokeWidth={current ? 1.2 : 0}
              />
              <text
                x={onLeft ? mx + markW + 10 : mx - 10}
                y={py + 3}
                textAnchor={onLeft ? "start" : "end"}
                className="fill-current"
                style={{
                  fontSize: 10,
                  fontWeight: current ? 600 : 400,
                  letterSpacing: "0.06em",
                }}
              >
                {no}
              </text>
              <title>{title}</title>
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.12em] uppercase text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-1 w-5 bg-ink/55" aria-hidden />
          Painting
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="inline-block h-3.5 w-3.5 border border-ink/70"
            aria-hidden
          />
          Sculpture
        </span>
        {currentSlug ? (
          <span className="text-accent">You are here · current work</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
