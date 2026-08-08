import type { Metadata } from "next";
import { CaseStudyCover } from "@/components/case-study/CaseStudyCover";

export const metadata: Metadata = {
  title: "Case Study — Aura Gallery",
  description:
    "웹 인터랙션과 정교한 디자인 시스템으로, 실제 미술관의 공간적 몰입을 온라인에서 재현한 갤러리 플랫폼입니다.",
};

export default function CaseStudyPage() {
  return (
    <main className="case-study-shell min-h-svh" lang="ko">
      <CaseStudyCover />
    </main>
  );
}
