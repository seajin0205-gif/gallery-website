"use client";

import { useEffect, useRef } from "react";
import { usePointerFx } from "@/lib/usePointerFx";

type CursorMode = "default" | "link" | "view" | "zoom" | "native";

const TAB_PROXIMITY = 48;

function nearCategory(x: number, y: number) {
  const tabs = document.querySelectorAll("[role='tab']");
  for (const tab of tabs) {
    const rect = tab.getBoundingClientRect();
    if (
      x >= rect.left - TAB_PROXIMITY &&
      x <= rect.right + TAB_PROXIMITY &&
      y >= rect.top - TAB_PROXIMITY &&
      y <= rect.bottom + TAB_PROXIMITY
    ) {
      return true;
    }
  }
  return false;
}

function cursorMode(target: EventTarget | null, x: number, y: number): CursorMode {
  if (!(target instanceof Element)) {
    return nearCategory(x, y) ? "link" : "default";
  }
  if (target.closest("input, textarea, select, [data-cursor='native']")) {
    return "native";
  }
  if (target.closest("[data-cursor='zoom']")) return "zoom";
  if (target.closest("[data-cursor='view']")) return "view";
  if (
    target.closest("a, button, summary, [role='button'], [data-cursor='link']") ||
    nearCategory(x, y)
  ) {
    return "link";
  }
  return "default";
}

export function CustomCursor() {
  const enabled = usePointerFx();
  const rootRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    const pointer = pointerRef.current;
    if (!root || !pointer) return;

    document.documentElement.classList.add("has-cursor");

    let x = 0;
    let y = 0;
    let frame = 0;
    let placed = false;
    let mode: CursorMode = "default";

    const paint = () => {
      pointer.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = 0;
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
        root.dataset.hidden = "false";
      }

      setMode(cursorMode(event.target, x, y));
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const hide = (event: MouseEvent) => {
      const outside =
        event.clientX <= 0 ||
        event.clientY <= 0 ||
        event.clientX >= window.innerWidth ||
        event.clientY >= window.innerHeight;
      if (!outside) return;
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
      <div ref={pointerRef} className="cursor-pointer">
        <span className="cursor-ring" />
        <span className="cursor-label">View</span>
      </div>
    </div>
  );
}
