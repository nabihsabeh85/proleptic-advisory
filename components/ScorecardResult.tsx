"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/Button";
import { DotList } from "@/components/DotList";
import { Eyebrow } from "@/components/Eyebrow";
import { LevelsDiagram } from "@/components/LevelsDiagram";
import { ScorecardLeadForm } from "@/components/ScorecardLeadForm";
import { site } from "@/content/site";
import { env, fill } from "@/lib/env";
import { countYes, scoreToLevel, TOTAL_QUESTIONS, type Answer } from "@/lib/scorecard";

type ScorecardResultProps = {
  answers: readonly Answer[];
  onRetake: () => void;
};

export function ScorecardResult({ answers, onRetake }: ScorecardResultProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const score = countYes(answers);
  const level = scoreToLevel(score);
  const ui = site.scorecard.ui;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div>
      <Eyebrow>{ui.resultEyebrow}</Eyebrow>
      <h1 ref={headingRef} tabIndex={-1} className="text-display mt-4 focus:outline-none">
        {level.headline}
      </h1>
      <p className="mt-6 font-serif text-[32px] leading-tight font-medium text-ink md:text-[40px]">
        {fill(ui.scoreLine, { score, total: TOTAL_QUESTIONS })}
      </p>

      <h2 className="sr-only">{site.home.levels.title}</h2>
      <LevelsDiagram highlight={level.level} className="mt-10" />

      <p className="text-body-lg measure mt-10 text-ink">{level.description}</p>
      <h2 className="text-h3 mt-8">{ui.nextStepsTitle}</h2>
      <DotList items={level.steps} className="mt-4" />

      <div className="mt-16 border-t border-mist pt-16">
        <h2 className="text-h2">{site.scorecard.cta.title}</h2>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          <div className="rounded-card border border-mist bg-white p-8">
            <Button href={env.bookingReview} className="w-full sm:w-auto">
              {site.scorecard.cta.book}
            </Button>
          </div>
          <div className="rounded-card border border-mist bg-white p-8">
            <ScorecardLeadForm score={score} level={level} answers={answers} />
          </div>
        </div>
        <p className="mt-10">
          <button
            type="button"
            onClick={onRetake}
            className="link inline-flex min-h-11 cursor-pointer items-center font-semibold"
          >
            {ui.retake}
          </button>
        </p>
      </div>
    </div>
  );
}
