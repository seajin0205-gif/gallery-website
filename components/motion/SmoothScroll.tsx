"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

const DESKTOP_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 768px)";

/**
 * Inertial wheel scrolling on desktop. Touch devices keep native momentum
 * scrolling so mobile stays at 60fps and doesn't fight the browser.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const skipReset = useRef(true);

  useEffect(() => {
    const pointer = window.matchMedia(DESKTOP_QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;
    let cancelled = false;

    const teardown = () => {
      instance?.destroy();
      instance = null;
      setLenis(null);
    };

    const sync = () => {
      const allow = pointer.matches && !reduce.matches;
      if (!allow) {
        teardown();
        return;
      }
      if (instance) return;

      void import("lenis").then(({ default: LenisCtor }) => {
        if (cancelled || instance) return;
        if (!pointer.matches || reduce.matches) return;

        instance = new LenisCtor({
          autoRaf: true,
          lerp: 0.085,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 0.9,
        });
        setLenis(instance);
      });
    };

    sync();
    pointer.addEventListener("change", sync);
    reduce.addEventListener("change", sync);

    return () => {
      cancelled = true;
      pointer.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
      teardown();
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (skipReset.current) {
      skipReset.current = false;
      return;
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
