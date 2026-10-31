"use client";

import type { ReactNode } from "react";
import { CustomCursor } from "./CustomCursor";
import { SmoothScroll } from "./SmoothScroll";

export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <CustomCursor />
      {children}
    </SmoothScroll>
  );
}
