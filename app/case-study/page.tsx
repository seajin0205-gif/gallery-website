import type { Metadata } from "next";
import { CaseStudyCover } from "@/components/case-study/CaseStudyCover";

export const metadata: Metadata = {
  title: "Case Study — AURA Digital Gallery",
  description:
    "Walking Through Space: A New Dimension of Digital Gallery — cover & overview for the AURA spatial gallery experience.",
};

export default function CaseStudyPage() {
  return (
    <main>
      <CaseStudyCover />
    </main>
  );
}
