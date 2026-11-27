import { site } from "../content/site.ts";

export type LevelNumber = 1 | 2 | 3 | 4;
export type Answer = boolean | null;

export type LevelResult = (typeof site.scorecard.levels)[number];

export const TOTAL_QUESTIONS = site.scorecard.questions.length;

export function countYes(answers: readonly Answer[]): number {
  return answers.filter((answer) => answer === true).length;
}

export function scoreToLevel(score: number): LevelResult {
  if (!Number.isInteger(score) || score < 0 || score > TOTAL_QUESTIONS) {
    throw new RangeError(
      `Score must be an integer from 0 to ${TOTAL_QUESTIONS}, got ${score}`,
    );
  }
  const level = site.scorecard.levels.find(
    (item) => score >= item.min && score <= item.max,
  );
  if (!level) throw new RangeError(`No level covers a score of ${score}`);
  return level;
}
