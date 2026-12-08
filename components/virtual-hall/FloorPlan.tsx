import { artworks } from "@/data/artworks";
import { FloorPlanMarks } from "./FloorPlanMarks";
import {
  D,
  PAD,
  SCALE,
  VIEW_D,
  VIEW_W,
  W,
  WALL,
} from "./floorPlanGeometry";
import { THEMES, type FloorPlanVariant } from "./floorPlanTheme";
import { ROOM } from "./types";

type FloorPlanProps = {
  currentSlug?: string;
  /** `case-study` matches the dark portfolio surface instead of a white sheet */
  variant?: FloorPlanVariant;
};

export function FloorPlan({
  currentSlug,
  variant = "sheet",
}: FloorPlanProps) {
  const t = THEMES[variant];
  const uid = variant === "case-study" ? "cs" : "sheet";
  const paintingAccents = artworks
    .filter((work) => work.kind === "painting")
    .map((work) => work.accent);
  const sculptureAccents = artworks
    .filter((work) => work.kind === "sculpture")
    .map((work) => work.accent);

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
              Hall {ROOM.width} × {ROOM.depth} m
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

          <FloorPlanMarks currentSlug={currentSlug} variant={variant} />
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
              {String(artworks.length).padStart(2, "0")} pieces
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
            {paintingAccents.slice(0, 3).map((accent) => (
              <span
                key={accent}
                className="inline-block h-1.5 w-2"
                style={{ backgroundColor: accent }}
              />
            ))}
          </span>
          Painting
        </span>
        <span className="inline-flex items-center gap-2.5">
          <span className="inline-flex gap-0.5" aria-hidden>
            {sculptureAccents.map((accent) => (
              <span
                key={accent}
                className="inline-block h-3 w-3 border"
                style={{
                  borderColor: accent,
                  backgroundColor: `${accent}66`,
                }}
              />
            ))}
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
