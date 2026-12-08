import { artworksBySlug, formatCatalogNumber } from "@/data/artworks";
import { toPlan } from "./floorPlanGeometry";
import { PLACEMENTS } from "./types";
import type { FloorPlanVariant } from "./floorPlanTheme";

type FloorPlanMarksProps = {
  currentSlug?: string;
  variant: FloorPlanVariant;
};

export function FloorPlanMarks({ currentSlug, variant }: FloorPlanMarksProps) {
  return (
    <>
      {PLACEMENTS.map((placement) => {
        const { px, py } = toPlan(placement.position[0], placement.position[2]);
        const work = artworksBySlug.get(placement.slug);
        const title = work?.title ?? placement.slug;
        const catalogNo = formatCatalogNumber(placement.slug);
        const current = placement.slug === currentSlug;
        const color = work?.accent ?? "#6b6862";

        if (work?.kind === "sculpture") {
          return (
            <g
              key={placement.slug}
              data-plan-anchor={
                placement.slug === "silver-aperture" ? "nav" : undefined
              }
            >
              {current ? (
                <circle cx={px} cy={py} r={24} fill={color} fillOpacity={0.12} />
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
                {catalogNo}
              </text>
              <title>{title}</title>
            </g>
          );
        }

        const onLeft = placement.position[0] < 0;
        const markW = 26;
        const markH = 7;
        const mx = onLeft ? px + 3 : px - markW - 3;
        const my = py - markH / 2;
        const labelX = onLeft ? mx + markW + 11 : mx - 11;

        return (
          <g key={placement.slug}>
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
              {catalogNo}
            </text>
            <title>{title}</title>
          </g>
        );
      })}
      <VisitorMark currentSlug={currentSlug} variant={variant} />
    </>
  );
}

function VisitorMark({
  currentSlug,
  variant,
}: {
  currentSlug?: string;
  variant: FloorPlanVariant;
}) {
  if (!currentSlug) return null;
  const placement = PLACEMENTS.find((item) => item.slug === currentSlug);
  if (!placement) return null;

  const isSculpture = artworksBySlug.get(currentSlug)?.kind === "sculpture";
  const onLeft = placement.position[0] < 0;
  let vx = placement.position[0];
  let vz = placement.position[2];
  if (isSculpture) {
    vz += 0.9;
  } else if (onLeft) {
    vx += 1.45;
    vz += 1.7;
  } else {
    // Silver (04) is at ~[1.85, 0.15]; place clearly above its number
    vx = 1.85;
    vz = -2.45;
  }

  const { px, py } = toPlan(vx, vz);
  const here = variant === "case-study" ? "#c8a97e" : "#8a7a5c";

  return (
    <g data-plan-anchor="here">
      <circle cx={px} cy={py} r={11} fill={here} fillOpacity={0.16} />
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
}
