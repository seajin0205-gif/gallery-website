"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { usePointerFx } from "@/lib/usePointerFx";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  maxTilt?: number;
};

export function TiltCard({
  children,
  className = "",
  style,
  maxTilt = 5.5,
}: TiltCardProps) {
  const enabled = usePointerFx();

  const onMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.transition = `transform 0.12s ${EASE}`;
  };

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg)`;
  };

  const onMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    el.style.transition = `transform 0.7s ${EASE}`;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      className={className}
      style={{
        ...style,
        transformStyle: enabled ? "preserve-3d" : undefined,
        willChange: enabled ? "transform" : undefined,
      }}
      onMouseEnter={enabled ? onMouseEnter : undefined}
      onMouseMove={enabled ? onMouseMove : undefined}
      onMouseLeave={enabled ? onMouseLeave : undefined}
    >
      {children}
    </div>
  );
}
