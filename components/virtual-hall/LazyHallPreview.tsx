"use client";

import dynamic from "next/dynamic";

export const LazyHallPreview = dynamic(
  () => import("./HallPreview").then((m) => m.HallPreview),
  { ssr: false },
);
