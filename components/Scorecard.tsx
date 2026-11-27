"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { ScorecardResult } from "@/components/ScorecardResult";
import { site } from "@/content/site";
import { fill } from "@/lib/env";
import { TOTAL_QUESTIONS, type Answer } from "@/lib/scorecard";

type Step = "intro" | "question" | "result";

const ADVANCE_DELAY_MS = 200;
const blankAnswers = (): Answer[] => Array.from({ length: TOTAL_QUESTIONS }, () => null);

export function Scorecard() {
  const { intro, questions, ui } = site.scorecard;
  const [step, setStep] = useState<Step>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(blankAnswers);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const goNext = useCallback((from: number) => {
    if (from >= TOTAL_QUESTIONS - 1) {
      setStep("result");
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      setIndex(from + 1);
    }
  }, []);

  const answer = useCallback(
    (value: boolean) => {
      clearTimer();
      setAnswers((previous) => previous.map((item, i) => (i === index ? value : item)));
      timer.current = setTimeout(() => {
        timer.current = null;
        goNext(index);
      }, ADVANCE_DELAY_MS);
    },
    [clearTimer, goNext, index],
  );

  const back = useCallback(() => {
    clearTimer();
    if (index === 0) setStep("intro");
    else setIndex(index - 1);
  }, [clearTimer, index]);

  const next = useCallback(() => {
    clearTimer();
    if (answers[index] !== null) goNext(index);
  }, [answers, clearTimer, goNext, index]);

  const retake = useCallback(() => {
    clearTimer();
    setAnswers(blankAnswers());
    setIndex(0);
    setStep("intro");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [clearTimer]);

  useEffect(() => {
    if (step !== "question") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "y") {
        event.preventDefault();
        answer(true);
      } else if (key === "n") {
        event.preventDefault();
        answer(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [step, answer]);

  if (step === "result") {
    return <ScorecardResult answers={answers} onRetake={retake} />;
  }

  if (step === "intro") {
    return (
      <div>
        <Eyebrow>{intro.eyebrow}</Eyebrow>
        <h1 className="text-display mt-4 max-w-[20ch]">{intro.title}</h1>
        <p className="text-body-lg measure mt-6">{intro.body}</p>
        <Button onClick={() => setStep("question")} className="mt-10">
          {intro.start}
        </Button>
      </div>
    );
  }

  const current = answers[index];
  const progressText = fill(ui.questionOf, { n: index + 1, total: TOTAL_QUESTIONS });

  return (
    <div>
      <h1 className="sr-only">{intro.eyebrow}</h1>

      <div
        role="progressbar"
        aria-label={ui.progressLabel}
        aria-valuemin={1}
        aria-valuemax={TOTAL_QUESTIONS}
        aria-valuenow={index + 1}
        aria-valuetext={progressText}
        className="h-2 w-full overflow-hidden rounded-full bg-mist"
      >
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-200 motion-reduce:transition-none"
          style={{ width: `${((index + 1) / TOTAL_QUESTIONS) * 100}%` }}
        />
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-8">
        <p className="text-small font-semibold tracking-wide text-slate">
          {progressText}
        </p>
        <h2 id="question-text" className="text-h2 mt-3 max-w-[28ch]">
          {questions[index]}
        </h2>
      </div>

      <div
        role="group"
        aria-labelledby="question-text"
        className="mt-10 grid max-w-[640px] grid-cols-2 gap-4"
      >
        {[
          { value: true, label: ui.yes },
          { value: false, label: ui.no },
        ].map((option) => {
          const selected = current === option.value;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={selected}
              onClick={() => answer(option.value)}
              className={`btn min-h-[72px] text-[20px] ${
                selected ? "btn-primary" : "btn-secondary"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="text-small mt-4 hidden md:block">{ui.keyboardHint}</p>

      <div className="mt-10 flex max-w-[640px] items-center justify-between gap-4">
        <Button variant="secondary" onClick={back}>
          {ui.back}
        </Button>
        <Button onClick={next} disabled={current === null}>
          {ui.next}
        </Button>
      </div>
    </div>
  );
}
