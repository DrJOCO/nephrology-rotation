import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TeamSnapshot } from "../../types";
import { buildTeamSnapshot } from "../../utils/teamSnapshots";
import TeamTab from "./TeamTab";

let rotationCode: string | null;
let publish: (snapshots: TeamSnapshot[]) => void;
const unsubscribe = vi.fn();
const subscribe = vi.fn((callback: typeof publish) => {
  publish = callback;
  return unsubscribe;
});
vi.mock("../../utils/store", () => ({
  default: {
    getRotationCode: () => rotationCode,
    onTeamSnapshotsChanged: (callback: typeof publish) => subscribe(callback),
  },
}));

const cohort: TeamSnapshot[] = [
  { ...buildTeamSnapshot({ studentId: "one", name: "Learner One", points: 70 }), activePatientCount: 1, patientCount: 1, topicCounts: { AKI: 1 } },
  { ...buildTeamSnapshot({ studentId: "two", name: "Learner Two", points: 120 }), activePatientCount: 2, patientCount: 2, topicCounts: { AKI: 1, CKD: 1 } },
];
const toggle = () => screen.getByRole("button", { name: "Participation leaderboard" });

beforeEach(() => {
  vi.clearAllMocks();
  rotationCode = "alpha";
});
afterEach(cleanup);

describe("Cohort", () => {
  it("shows shared topics and log totals first and reveals the existing rankings only on request", () => {
    render(<TeamTab currentStudentId="one" />);
    expect(screen.getByText(/Loading team/)).toBeInTheDocument();
    act(() => publish(cohort));

    expect(screen.getByText("3 active consult logs")).toBeVisible();
    expect(screen.getByText("2 topics logged")).toBeVisible();
    expect(screen.getByText("AKI")).toHaveTextContent("AKI ×2");
    expect(screen.getByText(/Points reflect activity, not grades or clinical skill/)).toBeVisible();
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(/Learner|ranked|🥇|120/)).not.toBeInTheDocument();

    fireEvent.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/ranked #2/)).toBeVisible();
    const rows = screen.getAllByRole("button", { name: /Learner/ });
    expect(rows[0]).toHaveTextContent("Learner Two");
    expect(rows[0]).toHaveTextContent("120");
    expect(rows[1]).toHaveTextContent("Learner One (You)");
    fireEvent.click(rows[0]);
    expect(rows[0]).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/Updated /)).toBeVisible();

    fireEvent.click(toggle());
    expect(screen.queryByText(/Learner|ranked|Updated /)).not.toBeInTheDocument();
    expect(screen.getByText("AKI")).toBeVisible();
    expect(subscribe).toHaveBeenCalledTimes(1);
  });

  it.each(["rotation", "student"])("resets comparison and snapshots when the %s changes", change => {
    const { rerender } = render(<TeamTab currentStudentId="one" />);
    act(() => publish(cohort));
    fireEvent.click(toggle());
    if (change === "rotation") rotationCode = "beta";
    rerender(<TeamTab currentStudentId={change === "student" ? "two" : "one"} />);
    expect(unsubscribe).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Learner|AKI|ranked/)).not.toBeInTheDocument();
    act(() => publish([cohort[1]]));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(/Learner|ranked/)).not.toBeInTheDocument();
  });

  it("does not offer comparison for guests or empty cohorts", () => {
    rotationCode = null;
    const { rerender } = render(<TeamTab currentStudentId="one" />);
    expect(screen.getByText(/Join a rotation/)).toBeVisible();
    expect(subscribe).not.toHaveBeenCalled();
    rotationCode = "alpha";
    rerender(<TeamTab currentStudentId="one" />);
    act(() => publish([]));
    expect(screen.getByText("No cohort activity yet.")).toBeVisible();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
