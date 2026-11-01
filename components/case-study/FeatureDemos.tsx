"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ZoomViewer } from "@/components/artwork/ZoomViewer";
import { getArtworkBySlug } from "@/data/artworks";

const HallPreview = dynamic(
  () =>
    import("@/components/virtual-hall/HallPreview").then((m) => m.HallPreview),
  { ssr: false },
);

export function FeatureAutoplay({ reduceMotion }: { reduceMotion: boolean }) {
  const [visible, setVisible] = useState(false);
  const [stop, setStop] = useState("The hall");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true);
      },
      { rootMargin: "240px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0 bg-[#121212]">
      {visible ? (
        <HallPreview
          playback
          reduceMotion={reduceMotion}
          onStop={setStop}
          className="absolute inset-0"
        />
      ) : (
        <Image
          src="/virtual-hall-3d.png"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1600px"
          className="object-cover object-[center_48%]"
          aria-hidden
        />
      )}
      <p className="pointer-events-none absolute top-3 left-3 z-10 bg-black/45 px-3 py-1.5 font-sans text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur-sm">
        {reduceMotion ? "Paused" : `Playing · ${stop}`}
      </p>
    </div>
  );
}

export function FeatureZoomDemo() {
  const work = getArtworkBySlug("violet-impasto");
  if (!work) return null;

  return (
    <div className="bg-[#f8f7f5] px-4 py-6 text-[#1c1b19] md:px-8 md:py-8">
      <ZoomViewer work={work} />
    </div>
  );
}
