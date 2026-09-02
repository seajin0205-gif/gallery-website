import { artworks } from "@/data/artworks";
import { PLACEMENTS, ROOM } from "@/components/virtual-hall/types";

type FloorPlanProps = {
  currentSlug?: string;
  /** `case-study` matches the dark portfolio surface instead of a white sheet */
  variant?: "sheet" | "case-study";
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

const THEMES = {
  sheet: {
    figureShadow:
      "shadow-[0_1px_0_rgba(28,27,25,0.03),0_16px_36px_-28px_rgba(28,27,25,0.28)]",
    panel: "border border-ink/10 bg-white",
    header: "border-b border-ink/8 bg-white",
    footer: "border-t border-ink/8 bg-white text-muted",
    footerCell: "border-r border-ink/8",
    title: "text-ink",
    muted: "text-muted",
    caption: "text-muted",
    accent: "text-accent",
    accentDot: "bg-accent/80 ring-accent/20",
    svgText: "text-ink",
    sheet: "#ffffff",
    wallTop: "#ececea",
    wallBot: "#e2e2de",
    floorTop: "#ffffff",
    floorBot: "#f6f6f4",
    wallStroke: "#3d3c39",
    grid: "#1c1b19",
    gridOpacity: 0.05,
    doorFill: "#ffffff",
    windowFill: "#ffffff",
    windowGlass: "#cfe3ee",
    compassFill: "#ffffff",
    compassStroke: "#d4d3cf",
    compassMark: "#3d3c39",
    labelMuted: "#6b6862",
    labelWindow: "#6a8494",
    dim: "#6b6862",
    path: "#8a9aa8",
    wash0: "#9ec5d8",
    wash1: "#b8d4e4",
    wash2: "#d8e8f0",
    mullion: "#6a8494",
    doorArc: "#9ec5d8",
  },
  "case-study": {
    figureShadow: "",
    panel: "border border-[var(--cs-line)] bg-[var(--cs-surface)]",
    header: "border-b border-[var(--cs-line)] bg-[var(--cs-surface)]",
    footer:
      "border-t border-[var(--cs-line)] bg-[var(--cs-bg-elevated)] text-[var(--cs-muted)]",
    footerCell: "border-r border-[var(--cs-line)]",
    title: "text-[var(--cs-ink)]",
    muted: "text-[var(--cs-muted)]",
    caption: "text-[var(--cs-muted)]",
    accent: "text-[var(--cs-accent)]",
    accentDot: "bg-[var(--cs-accent)]/80 ring-[var(--cs-accent)]/20",
    svgText: "text-[var(--cs-ink)]",
    sheet: "#1b1b1b",
    wallTop: "#2e2e2e",
    wallBot: "#262626",
    floorTop: "#242424",
    floorBot: "#1f1f1f",
    wallStroke: "#5c5c5c",
    grid: "#f5f5f5",
    gridOpacity: 0.06,
    doorFill: "#1b1b1b",
    windowFill: "#1b1b1b",
    windowGlass: "#3d4f5c",
    compassFill: "#242424",
    compassStroke: "#3a3a3a",
    compassMark: "#d4d4d4",
    labelMuted: "#8f8f8f",
    labelWindow: "#8fa3b0",
    dim: "#8f8f8f",
    path: "#9aa8b4",
    wash0: "#5a7a8c",
    wash1: "#4a6575",
    wash2: "#2a3a44",
    mullion: "#7a92a0",
    doorArc: "#5a7a8c",
  },
} as const;

export function FloorPlan({
  currentSlug,
  variant = "sheet",
}: FloorPlanProps) {
  const titleBySlug = new Map(artworks.map((a) => [a.slug, a.title]));
  const kindBySlug = new Map(artworks.map((a) => [a.slug, a.kind]));
  const t = THEMES[variant];
  const uid = variant === "case-study" ? "cs" : "sheet";

  const rx = PAD;
  const ry = PAD;
  const doorX = rx + W / 2;
  const windowX = rx + W / 2;

  return (
    <figure
      className={`w-full max-w-xl ${
        variant === "case-study" ? "mx-auto" : "lg:ml-auto"
      }`}
    >
      <div className={`relative overflow-hidden ${t.panel} ${t.figureShadow}`}>
        {/* Sheet header */}
        <div
          className={`flex items-end justify-between gap-4 px-5 py-3.5 md:px-6 ${t.header}`}
        >
          <div>
            <p
              className={`text-[10px] tracking-[0.22em] uppercase ${t.muted}`}
            >
              AURA · Spatial plan
            </p>
            <p
              className={`mt-1 font-display text-lg tracking-wide md:text-xl ${t.title}`}
            >
              Hall 12 × 18 m
            </p>
          </div>
          <div
            className={`text-right text-[10px] leading-relaxed tracking-[0.14em] uppercase ${t.muted}`}
          >
            <p>Scale 1 : 50</p>
            <p className="mt-0.5">Drawing FP-01</p>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_D}`}
          className={`h-auto w-full ${t.svgText}`}
          role="img"
          aria-label="AURA gallery floor plan — six works in a rectangular hall"
        >
          <defs>
            <pattern
              id={`floor-grid-${uid}`}
              width={SCALE}
              height={SCALE}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`}
                fill="none"
                stroke={t.grid}
                strokeWidth={0.35}
                opacity={t.gridOpacity}
              />
            </pattern>
            <linearGradient
              id={`window-wash-${uid}`}
              x1="0"
              y1="1"
              x2="0"
              y2="0"
            >
              <stop offset="0%" stopColor={t.wash0} stopOpacity={0.28} />
              <stop offset="50%" stopColor={t.wash1} stopOpacity={0.1} />
              <stop offset="100%" stopColor={t.wash2} stopOpacity={0} />
            </linearGradient>
            <linearGradient
              id={`floor-tone-${uid}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={t.floorTop} />
              <stop offset="100%" stopColor={t.floorBot} />
            </linearGradient>
            <linearGradient
              id={`wall-fill-${uid}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={t.wallTop} />
              <stop offset="100%" stopColor={t.wallBot} />
            </linearGradient>
            <marker
              id={`dim-cap-${uid}`}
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
                stroke={t.dim}
                strokeWidth="0.8"
                opacity="0.5"
              />
            </marker>
          </defs>

          {/* Sheet wash */}
          <rect x={0} y={0} width={VIEW_W} height={VIEW_D} fill={t.sheet} />

          {/* Outer wall thickness */}
          <rect
            x={rx - WALL}
            y={ry - WALL}
            width={W + WALL * 2}
            height={D + WALL * 2}
            fill={`url(#wall-fill-${uid})`}
            stroke={t.wallStroke}
            strokeWidth={1.15}
            opacity={0.95}
          />

          {/* Interior floor */}
          <rect
            x={rx}
            y={ry}
            width={W}
            height={D}
            fill={`url(#floor-tone-${uid})`}
            stroke={t.wallStroke}
            strokeWidth={1.3}
          />
          <rect
            x={rx}
            y={ry}
            width={W}
            height={D}
            fill={`url(#floor-grid-${uid})`}
          />

          {/* Soft daylight from south window */}
          <rect
            x={rx + 8}
            y={ry + D * 0.52}
            width={W - 16}
            height={D * 0.48 - 4}
            fill={`url(#window-wash-${uid})`}
          />

          {/* Entry door opening + swing */}
          <rect
            x={doorX - 14}
            y={ry - WALL - 0.5}
            width={28}
            height={WALL + 1}
            fill={t.doorFill}
          />
          <path
            d={`M ${doorX - 14} ${ry} A 28 28 0 0 1 ${doorX + 14} ${ry}`}
            fill={t.doorArc}
            fillOpacity={0.1}
            stroke={t.labelMuted}
            strokeWidth={0.8}
            strokeDasharray="2.5 2.5"
            opacity={0.7}
          />
          <line
            x1={doorX - 14}
            y1={ry}
            x2={doorX - 14}
            y2={ry + 26}
            stroke={t.wallStroke}
            strokeWidth={1.1}
            opacity={0.65}
          />

          {/* Window mullions on south wall */}
          <rect
            x={windowX - 36}
            y={ry + D - 1}
            width={72}
            height={WALL + 2}
            fill={t.windowFill}
          />
          <rect
            x={windowX - 36}
            y={ry + D}
            width={72}
            height={WALL}
            fill={t.windowGlass}
            fillOpacity={0.9}
          />
          <g stroke={t.mullion} strokeWidth={0.85} opacity={0.7}>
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
            fill={t.labelMuted}
            style={{ fontSize: 9, letterSpacing: "0.18em", opacity: 0.85 }}
          >
            ENTRY
          </text>
          <text
            x={windowX}
            y={ry + D + WALL + 16}
            textAnchor="middle"
            fill={t.labelWindow}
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
              fill={t.compassFill}
              stroke={t.compassStroke}
              strokeWidth={0.9}
            />
            <line
              x1={0}
              y1={8}
              x2={0}
              y2={-6}
              stroke={t.compassMark}
              strokeWidth={1.1}
            />
            <path d="M 0 -11 L 3.5 -3 L 0 -5 L -3.5 -3 Z" fill={t.compassMark} />
            <text
              x={0}
              y={18}
              textAnchor="middle"
              fill={t.labelMuted}
              style={{ fontSize: 8, letterSpacing: "0.14em" }}
            >
              N
            </text>
          </g>

          {/* Dimension lines */}
          <g opacity={0.65} stroke={t.dim} fill={t.dim}>
            <line
              x1={rx}
              y1={ry + D + WALL + 28}
              x2={rx + W}
              y2={ry + D + WALL + 28}
              strokeWidth={0.7}
              markerStart={`url(#dim-cap-${uid})`}
              markerEnd={`url(#dim-cap-${uid})`}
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
              markerStart={`url(#dim-cap-${uid})`}
              markerEnd={`url(#dim-cap-${uid})`}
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
            stroke={t.path}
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
                <g
                  key={p.slug}
                  data-plan-anchor={
                    p.slug === "silver-aperture" ? "nav" : undefined
                  }
                >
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

          {/* Visitor stand point — diagonally below the current wall work */}
          {(() => {
            if (!currentSlug) return null;
            const placement = PLACEMENTS.find((p) => p.slug === currentSlug);
            if (!placement) return null;
            const isSculpture =
              kindBySlug.get(currentSlug) === "sculpture";
            const onLeft = placement.position[0] < 0;
            let vx = placement.position[0];
            let vz = placement.position[2];
            if (isSculpture) {
              vz += 0.9;
            } else {
              // Stand in front of the canvas, toward hall center.
              // For right-wall works (e.g. violet 02), sit above sculpture 04 label.
              if (onLeft) {
                vx += 1.45;
                vz += 1.7;
              } else {
                // Silver (04) is at ~[1.85, 0.15]; place clearly above its number
                vx = 1.85;
                vz = -2.45;
              }
            }
            const { px, py } = toPlan(vx, vz);
            const here =
              variant === "case-study" ? "#c8a97e" : "#8a7a5c";
            return (
              <g key="visitor-here" data-plan-anchor="here">
                <circle
                  cx={px}
                  cy={py}
                  r={11}
                  fill={here}
                  fillOpacity={0.16}
                />
                <circle
                  cx={px}
                  cy={py}
                  r={4.8}
                  fill={here}
                  stroke={variant === "case-study" ? "#1b1b1b" : "#ffffff"}
                  strokeWidth={1.4}
                />
                <title>You are here</title>
              </g>
            );
          })()}
        </svg>

        {/* Title block footer */}
        <div
          className={`grid grid-cols-3 text-[10px] tracking-[0.12em] uppercase ${t.footer}`}
        >
          <div className={`px-4 py-3 md:px-5 ${t.footerCell}`}>
            <p className="opacity-70">Works</p>
            <p
              className={`mt-1 font-display text-sm tracking-wide normal-case ${t.title}`}
            >
              06 pieces
            </p>
          </div>
          <div className={`px-4 py-3 md:px-5 ${t.footerCell}`}>
            <p className="opacity-70">Light</p>
            <p
              className={`mt-1 font-display text-sm tracking-wide normal-case ${t.title}`}
            >
              South wash
            </p>
          </div>
          <div className="px-4 py-3 md:px-5">
            <p className="opacity-70">Pace</p>
            <p
              className={`mt-1 font-display text-sm tracking-wide normal-case ${t.title}`}
            >
              Walking
            </p>
          </div>
        </div>
      </div>

      <figcaption
        className={`mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11px] tracking-[0.12em] uppercase ${t.caption}`}
      >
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
          <span className={`inline-flex items-center gap-2 ${t.accent}`}>
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full ring-4 ${t.accentDot}`}
              aria-hidden
            />
            You are here
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
