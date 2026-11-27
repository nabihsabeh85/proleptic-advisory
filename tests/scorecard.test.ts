import assert from "node:assert/strict";
import { test } from "node:test";
import { countYes, scoreToLevel } from "../lib/scorecard.ts";

const EXPECTED: Record<number, number> = {
  0: 1,
  1: 1,
  2: 1,
  3: 1,
  4: 2,
  5: 2,
  6: 2,
  7: 3,
  8: 3,
  9: 4,
  10: 4,
};

for (const [score, level] of Object.entries(EXPECTED)) {
  test(`score ${score} maps to level ${level}`, () => {
    assert.equal(scoreToLevel(Number(score)).level, level);
  });
}

test("headlines match the spec wording", () => {
  assert.equal(scoreToLevel(6).headline, "You are at Level 2: Assistants.");
  assert.equal(scoreToLevel(10).headline, "You are at Level 4: Automated processes.");
});

test("rejects out-of-range scores", () => {
  assert.throws(() => scoreToLevel(-1), RangeError);
  assert.throws(() => scoreToLevel(11), RangeError);
  assert.throws(() => scoreToLevel(2.5), RangeError);
});

test("countYes ignores unanswered and no answers", () => {
  assert.equal(countYes([true, false, null, true]), 2);
});
