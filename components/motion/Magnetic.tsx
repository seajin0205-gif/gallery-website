"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { usePointerFx } from "@/lib/usePointerFx";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the control leans toward the pointer. Keep this gentle. */
  strength?: number;
};

export function Magnetic({
  children,
  className = "",
  strength = 0.32,
}: MagneticProps) {
  const enabled = usePointerFx();
  const moveRef = useRef<HTMLDivElement>(null);
  const current = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => {
    return () => {
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  const tick = () => {
    const el = moveRef.current;
    if (!el) return;

    const from = current.current;
    const to = target.current;
    from.x += (to.x - from.x) * 0.18;
    from.y += (to.y - from.y) * 0.18;
    el.style.transform = `translate3d(${from.x.toFixed(2)}px, ${from.y.toFixed(2)}px, 0)`;

    if (Math.abs(to.x - from.x) > 0.08 || Math.abs(to.y - from.y) > 0.08) {
      frame.current = window.requestAnimationFrame(tick);
    } else {
      frame.current = 0;
      if (to.x === 0 && to.y === 0) {
        from.x = 0;
        from.y = 0;
        el.style.transform = "";
      }
    }
  };

  const start = () => {
    if (!frame.current) frame.current = window.requestAnimationFrame(tick);
  };

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = moveRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const originX = rect.left + rect.width / 2 - current.current.x;
    const originY = rect.top + rect.height / 2 - current.current.y;
    target.current.x = (event.clientX - originX) * strength;
    target.current.y = (event.clientY - originY) * strength;
    start();
  };

  const onMouseLeave = () => {
    target.current.x = 0;
    target.current.y = 0;
    start();
  };

  return (
    <div className={className}>
      <div
        className="inline-flex"
        style={enabled ? { padding: 12, margin: -12 } : undefined}
        onMouseMove={enabled ? onMouseMove : undefined}
        onMouseLeave={enabled ? onMouseLeave : undefined}
      >
        <div ref={moveRef} className="inline-flex will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
