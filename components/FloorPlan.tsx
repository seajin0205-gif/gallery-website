import { artworks } from "@/data/artworks";
import { PLACEMENTS, ROOM } from "@/components/virtual-hall/types";

type FloorPlanProps = {
  currentSlug?: string;
};

/** SVG units: 1m = 20 units. Room 12 × 18 → 240 × 360 */
const SCALE = 20;
const PAD = 48;
const PAD_BOTTOM = 64;
const WALL = 5;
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

/** Rich pastel accents for a white sheet */
const WORK_COLORS: Record<string, string> = {
  "ember-field": "#e85d4a",
  "violet-impasto": "#8f75c9",
  "verdant-interval": "#4fad8f",
  "silver-aperture": "#6a96c4",
  "gold-arc": "#d9a83a",
  "bronze-ascent": "#d4895a",
};

export function FloorPlan({ currentSlug }: FloorPlanProps) {
  const titleBySlug = new Map(artworks.map((a) => [a.slug, a.title]));
  const kindBySlug = new Map(artworks.map((a) => [a.slug, a.kind]));

  const rx = PAD;
  const ry = PAD;
  const doorX = rx + W / 2;
  const windowX = rx + W / 2;

  return (
    <figure className="w-full max-w-xl lg:ml-auto">
      <div className="relative overflow-hidden border border-ink/10 bg-white shadow-[0_1px_0_rgba(28,27,25,0.03),0_16px_36px_-28px_rgba(28,27,25,0.28)]">
        {/* Sheet header */}
        <div className="flex items-end justify-between gap-4 border-b border-ink/8 bg-white px-5 py-3.5 md:px-6">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-muted">
              AURA · Spatial plan
            </p>
            <p className="mt-1 font-display text-lg tracking-wide text-ink md:text-xl">
              Hall 12 × 18 m
            </p>
          </div>
          <div className="text-right text-[10px] leading-relaxed tracking-[0.14em] uppercase text-muted">
            <p>Scale 1 : 50</p>
            <p className="mt-0.5">Drawing FP-01</p>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_D}`}
          className="h-auto w-full text-ink"
          role="img"
          aria-label="AURA gallery floor plan — six works in a rectangular hall"
        >
          <defs>
            <pattern
              id="floor-grid"
              width={SCALE}
              height={SCALE}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`}
                fill="none"
                stroke="#1c1b19"
                strokeWidth={0.35}
                opacity={0.05}
              />
            </pattern>
            <linearGradient id="window-wash" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#9ec5d8" stopOpacity={0.28} />
              <stop offset="50%" stopColor="#b8d4e4" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#d8e8f0" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="floor-tone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f6f6f4" />
            </linearGradient>
            <linearGradient id="wall-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ececea" />
              <stop offset="100%" stopColor="#e2e2de" />
            </linearGradient>
            <marker
              id="dim-cap"
              markerWidth="4"
              markerHeight="8"
              refX="2"
              refY="4"
              orient="auto"
            >
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="8"
                stroke="#6b6862"
                strokeWidth="0.8"
                opacity="0.5"
              />
            </marker>
          </defs>

          {/* Sheet wash */}
          <rect x={0} y={0} width={VIEW_W} height={VIEW_D} fill="#ffffff" />

          {/* Outer wall thickness */}
          <rect
            x={rx - WALL}
            y={ry - WALL}
            width={W + WALL * 2}
            height={D + WALL * 2}
            fill="url(#wall-fill)"
            stroke="#3d3c39"
            strokeWidth={1.15}
            opacity={0.95}
          />

          {/* Interior floor */}
          <rect
            x={rx}
            y={ry}
            width={W}
            height={D}
            fill="url(#floor-tone)"
            stroke="#3d3c39"
            strokeWidth={1.3}
          />
          <rect
            x={rx}
            y={ry}
            width={W}
            height={D}
            fill="url(#floor-grid)"
          />

          {/* Soft daylight from south window */}
          <rect
            x={rx + 8}
            y={ry + D * 0.52}
            width={W - 16}
            height={D * 0.48 - 4}
            fill="url(#window-wash)"
          />

          {/* Entry door opening + swing */}
          <rect
            x={doorX - 14}
            y={ry - WALL - 0.5}
            width={28}
            height={WALL + 1}
            fill="#ffffff"
          />
          <path
            d={`M ${doorX - 14} ${ry} A 28 28 0 0 1 ${doorX + 14} ${ry}`}
            fill="#9ec5d8"
            fillOpacity={0.1}
            stroke="#6b6862"
            strokeWidth={0.8}
            strokeDasharray="2.5 2.5"
            opacity={0.7}
          />
          <line
            x1={doorX - 14}
            y1={ry}
            x2={doorX - 14}
            y2={ry + 26}
            stroke="#3d3c39"
            strokeWidth={1.1}
            opacity={0.65}
          />

          {/* Window mullions on south wall */}
          <rect
            x={windowX - 36}
            y={ry + D - 1}
            width={72}
            height={WALL + 2}
            fill="#ffffff"
          />
          <rect
            x={windowX - 36}
            y={ry + D}
            width={72}
            height={WALL}
            fill="#cfe3ee"
            fillOpacity={0.9}
          />
          <g stroke="#6a8494" strokeWidth={0.85} opacity={0.7}>
            <line
              x1={windowX - 36}
              y1={ry + D + WALL / 2}
              x2={windowX + 36}
              y2={ry + D + WALL / 2}
            />
            <line
              x1={windowX - 12}
              y1={ry + D}
              x2={windowX - 12}
              y2={ry + D + WALL}
            />
            <line
              x1={windowX + 12}
              y1={ry + D}
              x2={windowX + 12}
              y2={ry + D + WALL}
            />
          </g>

          {/* Labels: Entry / Window / N */}
          <text
            x={doorX}
            y={ry - WALL - 12}
            textAnchor="middle"
            fill="#6b6862"
            style={{ fontSize: 9, letterSpacing: "0.18em", opacity: 0.85 }}
          >
            ENTRY
          </text>
          <text
            x={windowX}
            y={ry + D + WALL + 16}
            textAnchor="middle"
            fill="#6a8494"
            style={{ fontSize: 9, letterSpacing: "0.16em", opacity: 0.85 }}
          >
            WINDOW
          </text>

          {/* North arrow */}
          <g transform={`translate(${rx + W - 18}, ${ry + 22})`}>
            <circle
              cx={0}
              cy={0}
              r={14}
              fill="#ffffff"
              stroke="#d4d3cf"
              strokeWidth={0.9}
            />
            <line
              x1={0}
              y1={8}
              x2={0}
              y2={-6}
              stroke="#3d3c39"
              strokeWidth={1.1}
            />
            <path d="M 0 -11 L 3.5 -3 L 0 -5 L -3.5 -3 Z" fill="#3d3c39" />
            <text
              x={0}
              y={18}
              textAnchor="middle"
              fill="#6b6862"
              style={{ fontSize: 8, letterSpacing: "0.14em" }}
            >
              N
            </text>
          </g>

          {/* Dimension lines */}
          <g opacity={0.65} stroke="#6b6862" fill="#6b6862">
            <line
              x1={rx}
              y1={ry + D + WALL + 28}
              x2={rx + W}
              y2={ry + D + WALL + 28}
              strokeWidth={0.7}
              markerStart="url(#dim-cap)"
              markerEnd="url(#dim-cap)"
            />
            <text
              x={rx + W / 2}
              y={ry + D + WALL + 42}
              textAnchor="middle"
              style={{ fontSize: 9, letterSpacing: "0.1em" }}
            >
              {ROOM.width} m
            </text>
            <line
              x1={rx - WALL - 16}
              y1={ry}
              x2={rx - WALL - 16}
              y2={ry + D}
              strokeWidth={0.7}
              markerStart="url(#dim-cap)"
              markerEnd="url(#dim-cap)"
            />
            <text
              x={rx - WALL - 26}
              y={ry + D / 2}
              textAnchor="middle"
              style={{ fontSize: 9, letterSpacing: "0.1em" }}
              transform={`rotate(-90 ${rx - WALL - 26} ${ry + D / 2})`}
            >
              {ROOM.depth} m
            </text>
          </g>

          {/* Circulation path */}
          <path
            d={`M ${doorX} ${ry + 32}
                C ${doorX + 18} ${ry + D * 0.26},
                  ${rx + W * 0.38} ${ry + D * 0.42},
                  ${rx + W * 0.44} ${ry + D * 0.54}
                S ${rx + W * 0.56} ${ry + D * 0.72},
                  ${doorX} ${ry + D - 48}`}
            fill="none"
            stroke="#8a9aa8"
            strokeWidth={1.3}
            strokeDasharray="4 5"
            opacity={0.55}
          />

          {PLACEMENTS.map((p) => {
            const { px, py } = toPlan(p.position[0], p.position[2]);
            const kind = kindBySlug.get(p.slug);
            const title = titleBySlug.get(p.slug) ?? p.slug;
            const no = LABEL[p.slug] ?? "·";
            const current = p.slug === currentSlug;
            const isSculpture = kind === "sculpture";
            const color = WORK_COLORS[p.slug] ?? "#6b6862";

            if (isSculpture) {
              return (
                <g key={p.slug}>
                  {current ? (
                    <circle
                      cx={px}
                      cy={py}
                      r={24}
                      fill={color}
                      fillOpacity={0.12}
                    />
                  ) : null}
                  <rect
                    x={px - 11}
                    y={py - 11}
                    width={22}
                    height={22}
                    fill={color}
                    fillOpacity={current ? 0.28 : 0.16}
                    stroke={color}
                    strokeWidth={current ? 1.6 : 1.15}
                  />
                  <rect
                    x={px - 7}
                    y={py - 7}
                    width={14}
                    height={14}
                    fill="none"
                    stroke={color}
                    strokeWidth={0.65}
                    opacity={0.5}
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r={3.5}
                    fill={color}
                    opacity={current ? 1 : 0.8}
                  />
                  <text
                    x={px}
                    y={py - 18}
                    textAnchor="middle"
                    fill={color}
                    style={{
                      fontSize: 11,
                      fontWeight: current ? 700 : 600,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {no}
                  </text>
                  <title>{title}</title>
                </g>
              );
            }

            const onLeft = p.position[0] < 0;
            const markW = 26;
            const markH = 7;
            const mx = onLeft ? px + 3 : px - markW - 3;
            const my = py - markH / 2;
            const labelX = onLeft ? mx + markW + 11 : mx - 11;

            return (
              <g key={p.slug}>
                {current ? (
                  <ellipse
                    cx={mx + markW / 2}
                    cy={py}
                    rx={30}
                    ry={17}
                    fill={color}
                    fillOpacity={0.14}
                  />
                ) : null}
                <rect
                  x={mx - 1.5}
                  y={my - 1.5}
                  width={markW + 3}
                  height={markH + 3}
                  fill="none"
                  stroke={color}
                  strokeWidth={0.65}
                  opacity={0.4}
                />
                <rect
                  x={mx}
                  y={my}
                  width={markW}
                  height={markH}
                  fill={color}
                  fillOpacity={current ? 1 : 0.88}
                />
                <text
                  x={labelX}
                  y={py + 3.5}
                  textAnchor={onLeft ? "start" : "end"}
                  fill={color}
                  style={{
                    fontSize: 11,
                    fontWeight: current ? 700 : 600,
                    letterSpacing: "0.08em",
                  }}
                >
                  {no}
                </text>
                <title>{title}</title>
              </g>
            );
          })}
        </svg>

        {/* Title block footer */}
        <div className="grid grid-cols-3 border-t border-ink/8 bg-white text-[10px] tracking-[0.12em] uppercase text-muted">
          <div className="border-r border-ink/8 px-4 py-3 md:px-5">
            <p className="opacity-70">Works</p>
            <p className="mt-1 font-display text-sm tracking-wide text-ink normal-case">
              06 pieces
            </p>
          </div>
          <div className="border-r border-ink/8 px-4 py-3 md:px-5">
            <p className="opacity-70">Light</p>
            <p className="mt-1 font-display text-sm tracking-wide text-ink normal-case">
              South wash
            </p>
          </div>
          <div className="px-4 py-3 md:px-5">
            <p className="opacity-70">Pace</p>
            <p className="mt-1 font-display text-sm tracking-wide text-ink normal-case">
              Walking
            </p>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11px] tracking-[0.12em] uppercase text-muted">
        <span className="inline-flex items-center gap-2.5">
          <span className="inline-flex gap-0.5" aria-hidden>
            <span className="inline-block h-1.5 w-2 bg-[#e85d4a]" />
            <span className="inline-block h-1.5 w-2 bg-[#8f75c9]" />
            <span className="inline-block h-1.5 w-2 bg-[#4fad8f]" />
          </span>
          Painting
        </span>
        <span className="inline-flex items-center gap-2.5">
          <span className="inline-flex gap-0.5" aria-hidden>
            <span className="inline-block h-3 w-3 border border-[#6a96c4] bg-[#6a96c4]/40" />
            <span className="inline-block h-3 w-3 border border-[#d4895a] bg-[#d4895a]/40" />
          </span>
          Sculpture
        </span>
        <span className="inline-flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#8a9aa8]"
            aria-hidden
          />
          Circulation
        </span>
        {currentSlug ? (
          <span className="inline-flex items-center gap-2 text-accent">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-accent/80 ring-4 ring-accent/20"
              aria-hidden
            />
            You are here
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
