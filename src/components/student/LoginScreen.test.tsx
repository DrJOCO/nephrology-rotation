import "@testing-library/jest-dom/vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import LoginScreen from "./LoginScreen";

function props(): ComponentProps<typeof LoginScreen> {
  return {
    studentName: "Test Learner", studentEmail: "learner@example.test", studentPin: "", studentPinConfirm: "",
    loginMode: "first_time", authSessionKind: "none", emailFlowState: "idle", pinFlowMode: "create",
    joinCode: "", joinError: "", joining: false, authSubmitting: false, authError: "", authNotice: "",
    setStudentName: vi.fn(), setStudentEmail: vi.fn(), setStudentPin: vi.fn(), setStudentPinConfirm: vi.fn(),
    onLoginModeChange: vi.fn(), setJoinCode: vi.fn(), setJoinError: vi.fn(), onSendVerificationLink: vi.fn(),
    onCompleteEmailLinkSignIn: vi.fn(), onUseDifferentStudentAccount: vi.fn(), onJoinRotation: vi.fn(),
  };
}

afterEach(cleanup);
describe("Student sign-in actions", () => {
  it("makes verification primary, then verifies and joins only at the correct step", () => {
    const p = props();
    const { rerender } = render(<LoginScreen {...p} studentName="" />);
    expect(screen.getByLabelText("Your name")).toHaveValue("");
    expect(screen.getByLabelText("Email address")).toHaveValue(p.studentEmail);
    expect(screen.getByRole("button", { name: "Send verification link" })).toBeDisabled();
    expect(screen.queryByLabelText("Rotation code")).toBeNull();
    expect(screen.queryByText("Continue")).toBeNull();

    rerender(<LoginScreen {...p} />);
    fireEvent.click(screen.getByRole("button", { name: "Send verification link" }));
    expect(p.onSendVerificationLink).toHaveBeenCalledWith("create");
    rerender(<LoginScreen {...p} emailFlowState="link_sent" authNotice="Link sent" />);
    expect(screen.getByRole("status")).toHaveTextContent("Link sent");
    expect(screen.getByRole("button", { name: "Resend verification link" })).toBeEnabled();
    rerender(<LoginScreen {...p} emailFlowState="needs_completion" />);
    fireEvent.click(screen.getByRole("button", { name: "Complete verification" }));
    expect(p.onCompleteEmailLinkSignIn).toHaveBeenCalledOnce();
    expect(p.onJoinRotation).not.toHaveBeenCalled();

    rerender(<LoginScreen {...p} authSessionKind="verified" emailFlowState="pin_setup"
      studentPin="1234" studentPinConfirm="1234" joinCode="DEMO" />);
    expect(screen.getByLabelText("Create 4-digit PIN")).toBeVisible();
    expect(screen.getByLabelText("Confirm PIN")).toBeVisible();
    expect(screen.getByLabelText("Rotation code")).toHaveValue("DEMO");
    fireEvent.keyDown(screen.getByLabelText("Email address"), { key: "Enter" });
    expect(p.onJoinRotation).toHaveBeenCalledOnce();
    expect(p.onSendVerificationLink).toHaveBeenCalledTimes(1);
  });

  it("offers unselected MS3 and MS4 choices to new joiners but not on PIN reset", () => {
    const p = props();
    const setStudentYear = vi.fn();
    const { rerender } = render(<LoginScreen {...p} studentYear="" setStudentYear={setStudentYear} />);
    expect(screen.queryByRole("radio", { name: /MS4/ })).not.toBeInTheDocument();
    const joining = { ...p, authSessionKind: "verified", emailFlowState: "pin_setup", studentYear: "", setStudentYear } as const;
    rerender(<LoginScreen {...joining} />);
    expect(screen.getByRole("radio", { name: /MS3/ })).not.toBeChecked();
    expect(screen.getByRole("radio", { name: /MS4/ })).not.toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: /MS4/ }));
    expect(setStudentYear).toHaveBeenCalledWith("MS4");
    rerender(<LoginScreen {...joining} studentYear="MS4" />);
    expect(screen.getByRole("radio", { name: /MS4/ })).toBeChecked();
    rerender(<LoginScreen {...joining} loginMode="returning" pinFlowMode="reset" />);
    expect(screen.queryByRole("radio", { name: /MS4/ })).not.toBeInTheDocument();
  });

  it("retains returning students’ PIN and reset options", () => {
    const p = props();
    render(<LoginScreen {...p} loginMode="returning" studentPin="1234" joinCode="DEMO" />);
    expect(screen.getByRole("button", { name: "Sign In" })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Reset PIN" }));
    expect(p.onSendVerificationLink).toHaveBeenCalledWith("reset");
  });
});
