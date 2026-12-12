import { hashString } from "./contentFingerprint";

// Only the active learner may resume an unfinished attempt. Do not adopt legacy
// title-only drafts: there is no way to attribute them to a specific student.
export function attemptKey(rotationCode: string, studentId: string, activityId: string) {
  return "neph_attempt_v2:" + JSON.stringify([rotationCode, studentId, activityId]);
}

// A changed answer or reordered choices invalidate an in-progress attempt even
// if every question stem is unchanged. Keep the stored signature compact.
export function attemptFingerprint(
  questions: { q: string; choices: string[]; answer: number }[], questionCount?: number,
) {
  return hashString(JSON.stringify([questionCount, questions.map(q => [q.q, q.choices, q.answer])]));
}
