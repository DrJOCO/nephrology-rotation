import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { JoinRotationDates } from "./JoinRotationDates";

afterEach(cleanup);

it("lets the student preview the calculated end and confirm their own dates", () => {
  const confirm = vi.fn();
  render(<JoinRotationDates message="Fictional student" cohort={{ start: "2027-01-04", weeks: 4 }}
    joining={false} serverError="" onConfirm={confirm} onCancel={vi.fn()} />);
  expect(screen.getByLabelText("Rotation start")).toHaveProperty("value", "2027-01-04");
  expect(screen.getByText("Jan 31, 2027")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Rotation start"), { target: { value: "" } });
  expect(screen.getByRole("button", { name: "Join rotation" })).toHaveProperty("disabled", true);
  fireEvent.change(screen.getByLabelText("Rotation start"), { target: { value: "2027-01-11" } });
  fireEvent.change(screen.getByLabelText("Rotation length"), { target: { value: "2" } });
  expect(screen.getByText("Jan 24, 2027")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Join rotation" }));
  expect(confirm).toHaveBeenCalledWith({ start: "2027-01-11", weeks: 2 });
});

it("does not make up a start date for a legacy code without published defaults", () => {
  const confirm = vi.fn();
  render(<JoinRotationDates message="Fictional student" cohort={null}
    joining={false} serverError="" onConfirm={confirm} onCancel={vi.fn()} />);
  fireEvent.click(screen.getByRole("button", { name: "Join rotation" }));
  expect(confirm).toHaveBeenCalledWith(null);
});
