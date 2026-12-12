import { describe, expect, it } from "vitest";
import { rotationCheckInPhase } from "./rotationCheckIn";

const date = (year: number, month: number, day: number) => new Date(year, month - 1, day, 12, 0, 0);

describe("rotation check-in scheduling", () => {
  it.each([[1, 4], [2, 7], [3, 11], [4, 14]])(
    "opens a %d-week rotation on its calendar midpoint (%d days after start)", (weeks, midpoint) => {
      const start = "2026-03-04"; // The windows span the spring-forward change.
      expect(rotationCheckInPhase(start, weeks, date(2026, 3, 3))).toBe("upcoming");
      expect(rotationCheckInPhase(start, weeks, date(2026, 3, 3 + midpoint))).toBe("upcoming");
      expect(rotationCheckInPhase(start, weeks, date(2026, 3, 4 + midpoint))).toBe("open");
      expect(rotationCheckInPhase(start, weeks, date(2026, 3, 4 + weeks * 7))).toBe("wrap-up");
    },
  );

  it("doesn't fabricate a midpoint when dates are missing or malformed", () => {
    for (const start of [null, "", "bad", "2026-02-30"]) {
      expect(rotationCheckInPhase(start, 4, date(2026, 3, 10))).toBe("unscheduled");
    }
  });
});
