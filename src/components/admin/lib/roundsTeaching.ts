import { POST_QUIZ, PRE_QUIZ, WEEKLY_QUIZZES } from "../../../data/quizzes";
import type { InpatientGuideTopic } from "../../../data/inpatientGuides";
import type { AdminStudent, QuizScore } from "../../../types";
import { attemptFingerprint } from "../../../utils/attemptKey";

const BANKS = [
  { id: "pre", questions: PRE_QUIZ },
  { id: "post", questions: POST_QUIZ },
  ...[1, 2, 3, 4].map(week => ({ id: String(week), questions: WEEKLY_QUIZZES[week] })),
].map(bank => ({ ...bank, fingerprint: attemptFingerprint(bank.questions) }));

// Match the concept to an existing fictional consult, not just its module.
const CASE_LINKS: Array<[RegExp, InpatientGuideTopic]> = [
  [/^(acute interstitial nephritis)$/i, "AIN"],
  [/^contrast-associated aki$/i, "Contrast AKI"],
  [/^cardiorenal syndrome$/i, "Cardiorenal"],
  [/^hepatorenal syndrome$/i, "HRS"],
  [/^rhabdomyolysis$/i, "Rhabdo"],
  [/^diabetic kidney disease$/i, "DKD"],
  [/^dialysis indications$/i, "Dialysis"],
  [/^hyperkalemia(?:\b|:)|^refractory hyperkalemia$/i, "Hyperkalemia"],
  [/^hyponatremia correction limits$|^osmotic demyelination syndrome$|^siadh$/i, "Hyponatremia"],
  [/^hypernatremia$/i, "Hypernatremia"],
  [/^hypercalcemia$/i, "Hypercalcemia"],
  [/^mixed acid-base disorders$|^respiratory compensation$|^metabolic alkalosis$/i, "Acid-Base"],
  [/^post-streptococcal gn$|^glomerulonephritis$/i, "GN"],
  [/^transplant rejection$|^calcineurin inhibitor toxicity$/i, "Transplant AKI"],
  [/^aki(?: diagnostic criteria)?$|^prerenal aki$|^feurea interpretation$|^acute tubular necrosis$/i, "AKI"],
];

type StudentSignal = Pick<AdminStudent, "studentId" | "email" | "status" | "weeklyScores" | "preScore" | "postScore">;
const SEVEN_DAYS = 7 * 86400000;

export function buildRoundsTeaching(students: readonly StudentSignal[], now = new Date()) {
  const learners = new Map<string, Map<string, { topic: string; missed: boolean; time: number }>>();
  for (const learner of students) {
    if (learner.status !== "active") continue;
    const learnerKey = learner.email?.trim().toLowerCase() || learner.studentId;
    if (!learnerKey) continue;
    const evidence = learners.get(learnerKey) ?? new Map();
    learners.set(learnerKey, evidence);
    for (const bank of BANKS) {
      const scores: Array<QuizScore | null> = bank.id === "pre" ? [learner.preScore]
        : bank.id === "post" ? [learner.postScore] : learner.weeklyScores?.[bank.id] ?? [];
      if (!Array.isArray(scores)) continue;
      for (const score of scores) {
        // Older unversioned scores still count toward reports but cannot be
        // mapped back to concepts with confidence after question-bank edits.
        if (score?.questionFingerprint !== bank.fingerprint || !Array.isArray(score.answers)) continue;
        const time = Date.parse(score.date);
        if (!Number.isFinite(time) || time > +now || time <= +now - SEVEN_DAYS) continue;
        for (const answer of score.answers) {
          if (!answer || !Number.isInteger(answer.qIdx) || typeof answer.correct !== "boolean") continue;
          const topic = bank.questions[answer.qIdx]?.topic?.trim();
          if (!topic) continue;
          const key = bank.id + ":" + answer.qIdx;
          const earlier = evidence.get(key);
          if (!earlier || earlier.time < time || (earlier.time === time && answer.correct)) {
            evidence.set(key, { topic, missed: !answer.correct, time });
          }
        }
      }
    }
  }
  const topics = new Map<string, { label: string; missed: number; answered: number }>();
  for (const evidence of learners.values()) {
    const perLearner = new Map<string, { label: string; missed: boolean }>();
    for (const { topic, missed } of evidence.values()) {
      const key = topic.toLowerCase();
      const earlier = perLearner.get(key);
      perLearner.set(key, { label: topic, missed: missed || earlier?.missed || false });
    }
    for (const [key, { label, missed }] of perLearner) {
      const total = topics.get(key) ?? { label, missed: 0, answered: 0 };
      total.answered++;
      if (missed) total.missed++;
      topics.set(key, total);
    }
  }
  return [...topics.values()]
    .filter(t => t.missed >= 2)
    .sort((a, b) => b.missed - a.missed || b.missed / b.answered - a.missed / a.answered || a.label.localeCompare(b.label))
    .slice(0, 2)
    .map(t => ({ ...t, practice: CASE_LINKS.find(([pattern]) => pattern.test(t.label))?.[1] }));
}
