const DAY_MS = 86_400_000;

export interface LearnerRotation {
  start: string;
  weeks: number;
}

function calendarDate(value: unknown): Date | null {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value ? date : null;
}

export function rotationWeeks(value: unknown): number {
  const weeks = Number(value);
  return Number.isInteger(weeks) && weeks >= 1 && weeks <= 4 ? weeks : 4;
}

export function normalizeLearnerRotation(value: unknown): LearnerRotation | null {
  if (!value || typeof value !== "object") return null;
  const { start, weeks } = value as Partial<LearnerRotation>;
  if (!calendarDate(start) || typeof weeks !== "number" || weeks !== rotationWeeks(weeks)) return null;
  return { start: start as string, weeks };
}

/** The final scheduled day is inclusive; the existing calendar closes on the following day. */
export function learnerRotationEnd(value: LearnerRotation | null): string | null {
  if (!value) return null;
  const date = calendarDate(value.start);
  return date ? new Date(+date + (value.weeks * 7 - 1) * DAY_MS).toISOString().slice(0, 10) : null;
}

/** Only date and duration are published on the code lookup before membership. */
export function cohortJoinDates(settings: unknown): LearnerRotation | null {
  if (!settings || typeof settings !== "object") return null;
  const { rotationStart, duration } = settings as Record<string, unknown>;
  return normalizeLearnerRotation({ start: rotationStart, weeks: rotationWeeks(duration) });
}

export function effectiveLearnerTiming(
  learner: LearnerRotation | null | undefined,
  settings: { rotationStart?: string; duration?: string } | null | undefined,
): { rotationStart: string | undefined; totalWeeks: number } {
  return {
    rotationStart: learner?.start ?? settings?.rotationStart,
    totalWeeks: learner?.weeks ?? (parseInt(settings?.duration || "4", 10) || 4),
  };
}
