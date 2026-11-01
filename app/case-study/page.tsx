import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study/CaseStudy";

export const metadata: Metadata = {
  title: "Case Study — Aura Gallery",
  description:
    "A personal concept project: a gallery wall, a pointer zoom, and a walkable 3D hall, designed and built in Next.js.",
};

export default function CaseStudyPage() {
  return (
    <main className="case-study-shell min-h-svh" lang="en">
      <CaseStudy />
    </main>
  );
}
