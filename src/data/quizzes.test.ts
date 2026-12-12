import { describe, expect, it } from "vitest";
import { PRE_QUIZ_BY_WEEK, POST_QUIZ_BY_WEEK, WEEKLY_QUIZZES, TOPIC_REINFORCEMENT_BANK, resolveReinforcementTopic } from "./quizzes";

describe("resolveReinforcementTopic", () => {
  it("infers a reinforcement topic for pre-test questions without explicit topic metadata", () => {
    expect(resolveReinforcementTopic(PRE_QUIZ_BY_WEEK[2][0])).toBe("Hyponatremia");
    expect(resolveReinforcementTopic(PRE_QUIZ_BY_WEEK[3][4])).toBe("CKD");
  });

  it("maps explicit weekly topic aliases into canonical reinforcement buckets", () => {
    const hrsQuestion = WEEKLY_QUIZZES[1].find((question) => question.topic === "Hepatorenal Syndrome");
    const pdQuestion = WEEKLY_QUIZZES[4].find((question) => question.topic === "Peritoneal Dialysis");

    expect(resolveReinforcementTopic(hrsQuestion)).toBe("AKI");
    expect(resolveReinforcementTopic(pdQuestion)).toBe("Dialysis");
  });

  it("falls back from broad board-style labels to semantic topic matching", () => {
    const finerenoneQuestion = WEEKLY_QUIZZES[3].find((question) => question.explanation?.includes("FIDELIO-DKD"));
    const type4RtaQuestion = WEEKLY_QUIZZES[2].find((question) => question.explanation?.toLowerCase().includes("type 4 rta"));

    expect(resolveReinforcementTopic(finerenoneQuestion)).toBe("Diabetic Kidney Disease");
    expect(resolveReinforcementTopic(type4RtaQuestion)).toBe("Hyperkalemia");
  });
});

describe("clinical vignette arithmetic", () => {
  it("keeps bank ABG examples internally consistent when all three values are given", () => {
    const patterns = /pH (\d+\.\d+), pCO₂ (\d+), HCO₃⁻ (\d+)/;
    const questions = [
      ...Object.values(PRE_QUIZ_BY_WEEK).flat(),
      ...Object.values(POST_QUIZ_BY_WEEK).flat(),
      ...Object.values(WEEKLY_QUIZZES).flat(),
      ...Object.values(TOPIC_REINFORCEMENT_BANK).flat(),
    ];
    const checked = questions.flatMap(({ q }) => {
      const values = q.match(patterns);
      if (!values) return [];
      const [pH, pco2, hco3] = values.slice(1).map(Number);
      return [{ q, given: pH, estimated: 6.1 + Math.log10(hco3 / (0.03 * pco2)) }];
    });
    expect(checked.length).toBeGreaterThanOrEqual(5);
    for (const { q, given, estimated } of checked) {
      expect(Math.abs(given - estimated), q).toBeLessThan(0.04);
    }
  });
});
