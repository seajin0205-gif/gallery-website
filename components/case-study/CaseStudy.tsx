"use client";

import { CaseStudyHero } from "./CaseStudyHero";
import { ProjectOverview } from "./ProjectOverview";
import { ProblemObjective } from "./ProblemObjective";
import { KeyFeatures } from "./KeyFeatures";
import { ThreeDInteraction } from "./ThreeDInteraction";
import { DesignArchitecture } from "./DesignArchitecture";
import { UxEvolution } from "./UxEvolution";
import { Retrospective } from "./Retrospective";

export function CaseStudy() {
  return (
    <>
      <CaseStudyHero />
      <ProjectOverview />
      <ProblemObjective />
      <KeyFeatures />
      <ThreeDInteraction />
      <DesignArchitecture />
      <UxEvolution />
      <Retrospective />
    </>
  );
}
