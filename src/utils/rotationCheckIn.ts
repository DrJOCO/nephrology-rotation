import { dateKey } from "./date";

export const MID_ROTATION_CHECK_IN = "Mid-Rotation Check-In";

export type RotationCheckInPhase = "unscheduled" | "upcoming" | "open" | "wrap-up";

/** Open halfway through the scheduled block; keep it available for late catch-up. */
export function rotationCheckInPhase(start: string | null | undefined, weeks: number, today = new Date()): RotationCheckInPhase {
  if (!start || !/^\d{4}-\d{2}-\d{2}$/.test(start)) return "unscheduled";
  const startDate = new Date(start + "T00:00:00Z");
  if (!Number.isFinite(+startDate) || startDate.toISOString().slice(0, 10) !== start) return "unscheduled";
  const length = (Number.isFinite(weeks) && weeks > 0 ? Math.floor(weeks) || 4 : 4) * 7;
  const days = (+new Date(dateKey(today) + "T00:00:00Z") - +startDate) / 86400000;
  if (days < Math.ceil(length / 2)) return "upcoming";
  return days >= length ? "wrap-up" : "open";
}
