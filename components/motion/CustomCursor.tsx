"use client";

import { useEffect, useRef } from "react";
import { usePointerFx } from "@/lib/usePointerFx";

type CursorMode = "default" | "link" | "view" | "native";

function cursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest("input, textarea, select, [data-cursor='native']")) {
    return "native";
  }
  if (target.closest("[data-cursor='view']")) return "view";
  if (
    target.closest("a, button, summary, [role='button'], [data-cursor='link']")
  ) {
    return "link";
  }
  return "default";
}

export function CustomCursor() {
  const enabled = usePointerFx();
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring) return;

    document.documentElement.classList.add("has-cursor");

    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;
    let placed = false;
    let mode: CursorMode = "default";

    const paint = () => {
      ringX += (x - ringX) * 0.2;
      ringY += (y - ringY) * 0.2;
      const dotTransform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const ringTransform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = dotTransform;
      ring.style.transform = ringTransform;

      if (Math.abs(x - ringX) > 0.2 || Math.abs(y - ringY) > 0.2) {
        frame = window.requestAnimationFrame(paint);
      } else {
        frame = 0;
      }
    };

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const setMode = (next: CursorMode) => {
      if (next === mode) return;
      mode = next;
      root.dataset.mode = next;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      x = event.clientX;
      y = event.clientY;

      if (!placed) {
        placed = true;
        ringX = x;
        ringY = y;
        root.dataset.hidden = "false";
      }

      setMode(cursorMode(event.target));
      start();
    };

    const hide = () => {
      root.dataset.hidden = "true";
      placed = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", hide);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      className="cursor-root"
      data-mode="default"
      data-hidden="true"
      aria-hidden
    >
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-label">View</span>
      </div>
    </div>
  );
}
