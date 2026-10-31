"use client";

import { useEffect, useState } from "react";

/** Desktop hover only — phones, tablets, and reduced-motion stay on native UI. */
const QUERY = "(hover: hover) and (pointer: fine) and (min-width: 768px)";

export function usePointerFx() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia(QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(pointer.matches && !reduce.matches);
    };

    update();
    pointer.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}
