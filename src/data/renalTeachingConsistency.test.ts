import { describe, expect, it } from "vitest";
import { WEEKLY_CASES } from "./cases";
import { PRE_QUIZ_BY_WEEK, POST_QUIZ_BY_WEEK, TOPIC_REINFORCEMENT_BANK, WEEKLY_QUIZZES } from "./quizzes";
import { STUDY_SHEETS } from "./studySheets";
import { ALL_LANDMARK_TRIALS } from "./trials";
import { buildGnAssessment, DEFAULT_GN_INPUTS } from "../utils/gnTool";

const callouts = STUDY_SHEETS[3].flatMap(sheet => sheet.trialCallouts ?? []);
const exams = [PRE_QUIZ_BY_WEEK, POST_QUIZ_BY_WEEK, WEEKLY_QUIZZES, TOPIC_REINFORCEMENT_BANK];

describe("renal teaching consistency", () => {
  it.each([
    ["CREDENCE", "0.70"], ["DAPA-CKD", "0.61"], ["EMPA-KIDNEY", "0.72"],
    ["FIDELIO-DKD", "0.82"], ["FLOW", "0.76"],
  ])("keeps %s primary composite estimates aligned across both CKD/DKD sheets", (trial, hr) => {
    const pearls = callouts.filter(item => item.trial === trial);
    expect(pearls.length).toBeGreaterThanOrEqual(2);
    const takeaway = ALL_LANDMARK_TRIALS.find(item => item.name === trial)?.takeaway;
    for (const text of [takeaway, ...pearls.map(item => item.pearl)]) {
      expect(text).toMatch(/composite/i);
      expect(text).toContain("HR " + hr);
    }
  });

  it("identifies the ADVOCATE retraction rather than teaching its efficacy", () => {
    const report = ALL_LANDMARK_TRIALS.find(item => item.name.startsWith("ADVOCATE"));
    expect(report?.takeaway).toMatch(/retracted/i);
    expect(report?.url).toContain("NEJMe2608684");
    expect(callouts.find(item => item.trial.startsWith("ADVOCATE"))?.pearl).toMatch(/retracted/i);
    expect(JSON.stringify([exams, WEEKLY_CASES])).not.toMatch(/add avacopan/i);
  });

  it("does not instruct learners to add sparsentan to existing RAS blockade", () => {
    for (const trial of ["PROTECT", "DUPLEX"]) {
      const item = ALL_LANDMARK_TRIALS.find(entry => entry.name.startsWith(trial));
      expect(item?.significance).toMatch(/stop RAAS inhibitors/i);
    }
    expect(JSON.stringify(STUDY_SHEETS)).not.toMatch(/adjunct to ACEi\/ARB/i);
  });

  it("keeps selective plasma exchange guidance aligned in cases, exams and GN tool", () => {
    const assessment = buildGnAssessment({ ...DEFAULT_GN_INPUTS, selectedPositive: ["anca_pr3"] });
    for (const surface of [assessment, WEEKLY_CASES, exams]) {
      expect(JSON.stringify(surface)).toContain("SCr >3.4 mg/dL");
      expect(JSON.stringify(surface)).not.toMatch(/Cr >5\.7/);
    }
  });
});
