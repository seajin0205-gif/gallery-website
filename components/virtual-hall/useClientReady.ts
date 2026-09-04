"use client";

import { useEffect, useState } from "react";

/** True after mount — WebGL canvases should not render during SSR. */
export function useClientReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return ready;
}
