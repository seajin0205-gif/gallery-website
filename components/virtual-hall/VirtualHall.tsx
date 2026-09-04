"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { artworks, formatDimensions, getArtworkBySlug } from "@/data/artworks";
import { ArtworkSection } from "@/components/ArtworkSection";
import { TextTabs } from "@/components/TextTabs";
import type { LightMode } from "./types";

const HallScene = dynamic(
  () => import("./HallScene").then((m) => m.HallScene),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full w-full items-center justify-center bg-[#d8d4cc] text-xs tracking-[0.16em] uppercase text-muted"
        style={{ minHeight: "min(78vh, 820px)" }}
      >
        Loading hall…
      </div>
    ),
  },
);

const MODES: { id: LightMode; label: string }[] = [
  { id: "day", label: "Day" },
  { id: "night", label: "Night" },
  { id: "spotlight", label: "Spotlight" },
];

type VirtualHallProps = {
  currentSlug: string;
};

export function VirtualHall({ currentSlug }: VirtualHallProps) {
  const [mode, setMode] = useState<LightMode>("day");
  const [spotIntensity, setSpotIntensity] = useState(1.15);
  const [active, setActive] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const touchMove = useRef({ x: 0, y: 0 });
  const touchLook = useRef({ dx: 0, dy: 0 });
  const clickWalk = useRef(false);
  const dragLook = useRef({ dx: 0, dy: 0 });
  const touchLookOrigin = useRef<{
    active: boolean;
    id: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.pointerLockElement) document.exitPointerLock();
        clickWalk.current = false;
        setActive(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onSelect = useCallback((slug: string) => {
    setSelectedSlug(slug || null);
  }, []);

  const selected = selectedSlug ? getArtworkBySlug(selectedSlug) : null;
  const current = getArtworkBySlug(currentSlug);

  const onTouchStartLook = (e: React.TouchEvent) => {
    if (!active) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = t.clientX - rect.left;
    const y = t.clientY - rect.top;
    if (x < 140 && y > rect.height - 160) return;
    touchLookOrigin.current = {
      active: true,
      id: t.identifier,
      lastX: t.clientX,
      lastY: t.clientY,
    };
  };

  const onTouchMoveLook = (e: React.TouchEvent) => {
    const drag = touchLookOrigin.current;
    if (!drag?.active) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier !== drag.id) continue;
      touchLook.current.dx += t.clientX - drag.lastX;
      touchLook.current.dy += t.clientY - drag.lastY;
      drag.lastX = t.clientX;
      drag.lastY = t.clientY;
    }
  };

  const onTouchEndLook = (e: React.TouchEvent) => {
    const drag = touchLookOrigin.current;
    if (!drag) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === drag.id) {
        touchLookOrigin.current = null;
        break;
      }
    }
  };

  return (
    <ArtworkSection
      id="virtual-hall"
      sectionRef={sectionRef}
      className={`transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      kicker="Virtual Hall"
      title="Walk the room"
      description={
        <>
          A first-person gallery — click to walk in, drag to look, then switch
          Day, Night, or Spotlight to see how light remakes the surface.
          {current ? (
            <>
              {" "}
              You are standing with{" "}
              <span className="text-ink">{current.title}</span>.
            </>
          ) : null}
        </>
      }
      headerRight={
        <TextTabs
          ariaLabel="Lighting mode"
          value={mode}
          onChange={setMode}
          options={MODES}
        />
      }
      belowHeader={
        mode === "spotlight" ? (
          <div className="mt-6 flex max-w-sm items-center gap-4">
            <label
              htmlFor="spot-intensity"
              className="shrink-0 text-[11px] tracking-[0.14em] uppercase text-muted"
            >
              Intensity
            </label>
            <input
              id="spot-intensity"
              type="range"
              min={0.35}
              max={2}
              step={0.05}
              value={spotIntensity}
              onChange={(e) => setSpotIntensity(Number(e.target.value))}
              className="h-1 w-full cursor-pointer appearance-none bg-ink/15 accent-[var(--accent)]"
            />
          </div>
        ) : null
      }
      footer={
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          {artworks.length} works share one volume — plaster, soft floor, and
          light that can be rewritten. Pieces hang or stand at walking pace.
        </p>
      }
    >
      <div
        className="relative w-full"
        style={{ height: "min(78vh, 820px)" }}
        onTouchStart={onTouchStartLook}
        onTouchMove={onTouchMoveLook}
        onTouchEnd={onTouchEndLook}
        onTouchCancel={onTouchEndLook}
        onMouseLeave={() => {
          clickWalk.current = false;
          dragLook.current.dx = 0;
          dragLook.current.dy = 0;
        }}
      >
        <HallScene
          currentSlug={currentSlug}
          mode={mode}
          spotIntensity={spotIntensity}
          active={active}
          onActiveChange={setActive}
          selectedSlug={selectedSlug}
          onSelect={onSelect}
          touchMove={touchMove}
          touchLook={touchLook}
          clickWalk={clickWalk}
          dragLook={dragLook}
        />

        {active && (
          <TouchMovePad
            onMove={(x, y) => {
              touchMove.current.x = x;
              touchMove.current.y = y;
            }}
          />
        )}

        {selected && (
          <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-20 md:left-10 md:right-auto md:max-w-sm">
            <div className="pointer-events-auto border border-ink/10 bg-bg-bright/90 px-5 py-4 backdrop-blur-sm">
              <p className="font-display text-xl tracking-wide text-ink">
                {selected.title}
              </p>
              <p className="mt-1 text-xs tracking-[0.12em] text-muted">
                {selected.year} · {formatDimensions(selected)}
              </p>
              <Link
                href={`/artwork/${selected.slug}`}
                className="mt-3 inline-flex border-b border-ink/30 pb-0.5 text-[11px] tracking-[0.14em] uppercase text-ink transition-colors hover:border-ink"
                onClick={() => {
                  if (document.pointerLockElement) document.exitPointerLock();
                  setActive(false);
                }}
              >
                View work
              </Link>
            </div>
          </div>
        )}

        {active && (
          <p className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2 text-[10px] tracking-[0.16em] uppercase text-white/70 mix-blend-difference">
            Hold click to walk · drag to look · Esc to exit
          </p>
        )}
      </div>
    </ArtworkSection>
  );
}

function TouchMovePad({
  onMove,
}: {
  onMove: (x: number, y: number) => void;
}) {
  const origin = useRef<{ x: number; y: number; id: number } | null>(null);

  return (
    <div
      className="absolute bottom-6 left-6 z-20 h-28 w-28 touch-none md:hidden"
      aria-hidden
      onTouchStart={(e) => {
        const t = e.changedTouches[0];
        if (!t) return;
        origin.current = { x: t.clientX, y: t.clientY, id: t.identifier };
        onMove(0, 0);
      }}
      onTouchMove={(e) => {
        const o = origin.current;
        if (!o) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier !== o.id) continue;
          const dx = (t.clientX - o.x) / 48;
          const dy = (t.clientY - o.y) / 48;
          onMove(
            Math.max(-1, Math.min(1, dx)),
            Math.max(-1, Math.min(1, dy)),
          );
        }
      }}
      onTouchEnd={() => {
        origin.current = null;
        onMove(0, 0);
      }}
      onTouchCancel={() => {
        origin.current = null;
        onMove(0, 0);
      }}
    >
      <div className="flex h-full w-full items-center justify-center rounded-full border border-white/35 bg-black/25 text-[10px] tracking-[0.14em] uppercase text-white/80 backdrop-blur-sm">
        Move
      </div>
    </div>
  );
}
