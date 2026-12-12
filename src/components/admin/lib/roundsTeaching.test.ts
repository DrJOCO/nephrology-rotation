import { describe, expect, it } from "vitest";
import { WEEKLY_QUIZZES } from "../../../data/quizzes";
import type { AdminStudent, QuizScore } from "../../../types";
import { attemptFingerprint } from "../../../utils/attemptKey";
import { buildRoundsTeaching } from "./roundsTeaching";

const now = new Date("2026-12-12T18:00:00Z");
function attempt(topic: string, correct: boolean, date = "2026-12-12T10:00:00Z", fingerprint = true) {
  for (const [week, bank] of Object.entries(WEEKLY_QUIZZES)) {
    const qIdx = bank.findIndex(q => q.topic === topic);
    if (qIdx < 0) continue;
    return { week, score: {
      correct: correct ? 1 : 0, total: 1, date, answers: [{ qIdx, chosen: 0, correct }],
      ...(fingerprint ? { questionFingerprint: attemptFingerprint(bank) } : {}),
    } satisfies QuizScore };
  }
  throw new Error("Missing test topic: " + topic);
}
function student(id: string, ...attempts: ReturnType<typeof attempt>[]) {
  const weeklyScores: AdminStudent["weeklyScores"] = {};
  for (const { week, score } of attempts) (weeklyScores[week] ??= []).push(score);
  return { studentId: id, email: id + "@example.test", status: "active", weeklyScores,
    preScore: null, postScore: null } as const;
}

describe("rounds teaching signals", () => {
  const t = () => attempt("Hyperkalemia", false);
  it("counts distinct learners and links a matched fictional case, never an unrelated one", () => {
    const a = student("a", t(), t());
    const b = student("b", t());
    const c = student("c", attempt("Hyperkalemia", true));
    expect(buildRoundsTeaching([a, b, c], now)).toEqual([
      { label: "Hyperkalemia", answered: 3, missed: 2, practice: "Hyperkalemia" },
    ]);
    expect(buildRoundsTeaching([a, { ...a, studentId: "duplicate" }, c], now)).toEqual([]);
  });
  it("does not count old, unverified, future, completed, or subsequently corrected attempts", () => {
    const a = student("a", t());
    expect(buildRoundsTeaching([a, student("old", attempt("Hyperkalemia", false, "2026-12-04T10:00:00Z")),
      student("edited", attempt("Hyperkalemia", false, "2026-12-12T10:00:00Z", false)),
      student("future", attempt("Hyperkalemia", false, "2026-12-13T10:00:00Z")),
      { ...student("completed", t()), status: "completed" },
      student("corrected", t(), attempt("Hyperkalemia", true, "2026-12-12T14:00:00Z"))], now)).toEqual([]);
  });
});
