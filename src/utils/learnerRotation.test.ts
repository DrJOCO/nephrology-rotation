import { describe, expect, it } from "vitest";
import { cohortJoinDates, effectiveLearnerTiming, learnerRotationEnd, normalizeLearnerRotation } from "./learnerRotation";
import { getCalendarWeek, hasRotationEnded } from "./moduleProgression";
import { rotationCheckInPhase } from "./rotationCheckIn";

describe("individual rotation dates", () => {
  const settings = { rotationStart: "2027-01-04", duration: "4" };

  it("mirrors only the proposed dates and does not change existing cohort-only behavior", () => {
    expect(cohortJoinDates({ ...settings, adminPin: "example" })).toEqual({ start: "2027-01-04", weeks: 4 });
    expect(effectiveLearnerTiming(null, settings)).toEqual({ rotationStart: "2027-01-04", totalWeeks: 4 });
    expect(cohortJoinDates({ duration: "4" })).toBeNull();
    expect(effectiveLearnerTiming(null, { duration: "3" })).toEqual({ rotationStart: undefined, totalWeeks: 3 });
  });

  it.each([
    { start: "", weeks: 4 }, { start: "2027-01-4", weeks: 4 },
    { start: "2027-02-29", weeks: 4 }, { start: "2027-01-04", weeks: 0 },
    { start: "2027-01-04", weeks: -1 }, { start: "2027-01-04", weeks: 2.5 },
    { start: "2027-01-04", weeks: 5 }, { start: "2027-01-04", weeks: "2" },
  ])("rejects invalid schedule %j", schedule => expect(normalizeLearnerRotation(schedule)).toBeNull());

  it("sets distinct calendar weeks/check-in for staggered students without shifting the cohort", () => {
    const later = effectiveLearnerTiming({ start: "2027-01-14", weeks: 2 }, settings);
    const earlier = effectiveLearnerTiming(null, settings);
    const day = new Date(2027, 0, 18, 12);
    expect(getCalendarWeek(earlier.rotationStart, earlier.totalWeeks, day)).toBe(3);
    expect(rotationCheckInPhase(earlier.rotationStart, earlier.totalWeeks, day)).toBe("open");
    expect(getCalendarWeek(later.rotationStart, later.totalWeeks, day)).toBe(1);
    expect(rotationCheckInPhase(later.rotationStart, later.totalWeeks, day)).toBe("upcoming");
    expect(rotationCheckInPhase(later.rotationStart, later.totalWeeks, new Date(2027, 0, 21, 0))).toBe("open");
  });

  it("honors the shown inclusive last day across leap/month/DST boundaries", () => {
    expect(learnerRotationEnd({ start: "2028-02-28", weeks: 1 })).toBe("2028-03-05");
    const spring = "2027-03-08";
    expect(learnerRotationEnd({ start: spring, weeks: 1 })).toBe("2027-03-14");
    expect(hasRotationEnded(spring, 1, new Date(2027, 2, 14, 23, 59))).toBe(false);
    expect(hasRotationEnded(spring, 1, new Date(2027, 2, 15, 0, 0))).toBe(true);
    expect(rotationCheckInPhase(spring, 1, new Date(2027, 2, 15, 0, 0))).toBe("wrap-up");
    expect(learnerRotationEnd({ start: "2026-12-28", weeks: 1 })).toBe("2027-01-03");
  });
});
