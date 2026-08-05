import type { Metadata } from "next";
import { CaseStudyCover } from "@/components/case-study/CaseStudyCover";

export const metadata: Metadata = {
  title: "Case Study — Aura Gallery",
  description:
    "An online gallery platform that recreates the spatial immersion of a physical art museum through web interactions and a sophisticated design system.",
};

export default function CaseStudyPage() {
  return (
    <main className="case-study-shell min-h-svh">
      <CaseStudyCover />
    </main>
  );
}
