"use client";

import { useEffect, useRef, type TouchEvent } from "react";

type LookOrigin = {
  active: boolean;
  id: number;
  lastX: number;
  lastY: number;
};

/** Pointer and touch channels the walkable hall reads each frame. */
export function useHallInput(
  active: boolean,
  setActive: (active: boolean) => void,
) {
  const touchMove = useRef({ x: 0, y: 0 });
  const touchLook = useRef({ dx: 0, dy: 0 });
  const clickWalk = useRef(false);
  const dragLook = useRef({ dx: 0, dy: 0 });
  const touchLookOrigin = useRef<LookOrigin | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (document.pointerLockElement) document.exitPointerLock();
      clickWalk.current = false;
      setActive(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setActive]);

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (!active) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    // Leave the on-screen move pad free to start its own gesture.
    if (x < 140 && y > rect.height - 160) return;
    touchLookOrigin.current = {
      active: true,
      id: touch.identifier,
      lastX: touch.clientX,
      lastY: touch.clientY,
    };
  };

  const onTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const drag = touchLookOrigin.current;
    if (!drag?.active) return;
    for (let i = 0; i < event.changedTouches.length; i++) {
      const touch = event.changedTouches[i];
      if (touch.identifier !== drag.id) continue;
      touchLook.current.dx += touch.clientX - drag.lastX;
      touchLook.current.dy += touch.clientY - drag.lastY;
      drag.lastX = touch.clientX;
      drag.lastY = touch.clientY;
    }
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const drag = touchLookOrigin.current;
    if (!drag) return;
    for (let i = 0; i < event.changedTouches.length; i++) {
      if (event.changedTouches[i].identifier === drag.id) {
        touchLookOrigin.current = null;
        break;
      }
    }
  };

  const onMouseLeave = () => {
    clickWalk.current = false;
    dragLook.current.dx = 0;
    dragLook.current.dy = 0;
  };

  return {
    touchMove,
    touchLook,
    clickWalk,
    dragLook,
    stageHandlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel: onTouchEnd,
      onMouseLeave,
    },
  };
}
