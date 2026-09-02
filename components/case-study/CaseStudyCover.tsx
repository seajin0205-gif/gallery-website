"use client";

import { PortfolioHero } from "./PortfolioHero";
import { ProjectOverview } from "./ProjectOverview";
import { ProblemObjective } from "./ProblemObjective";
import { KeyFeatures } from "./KeyFeatures";
import { ThreeDInteraction } from "./ThreeDInteraction";
import { DesignArchitecture } from "./DesignArchitecture";
import { UxEvolution } from "./UxEvolution";
import { Retrospective } from "./Retrospective";

export function CaseStudyCover() {
  return (
    <>
      <PortfolioHero />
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
