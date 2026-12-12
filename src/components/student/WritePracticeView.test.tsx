import "@testing-library/jest-dom/vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import WritePracticeView, { WRITE_PRACTICE_RUBRIC } from "./WritePracticeView";
import InpatientGuideView from "./InpatientGuideView";
import { INPATIENT_GUIDE_TOPICS, INPATIENT_GUIDES } from "../../data/inpatientGuides";

import { INPATIENT_SKILLS } from "../../data/inpatientSkills";
import { buildPracticeConsultLayout } from "../../data/practiceConsultLayout";

// jsdom has no matchMedia; useIsMobile needs a stub with the listener API.
window.matchMedia = ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
})) as typeof window.matchMedia;

afterEach(cleanup);

describe("WritePracticeView", () => {
  it("lists a practice case for every consult guide", () => {
    const onSelectTopic = vi.fn();
    render(<WritePracticeView onBack={() => {}} onSelectTopic={onSelectTopic} />);
    fireEvent.click(screen.getByRole("button", { name: /Hypernatremia Consult/ }));
    expect(onSelectTopic).toHaveBeenCalledWith("Hypernatremia");
    for (const title of ["Acid-Base Consult", "Hypercalcemia Consult", "Kidney Transplant with AKI", "Acute Interstitial Nephritis", "Obstructive (Post-Renal) AKI"]) {
      expect(screen.getByRole("button", { name: new RegExp(title.replace(/[()]/g, "\\$&")) })).toBeInTheDocument();
    }
    expect(screen.getAllByRole("button", { name: /Consult|AKI|Nephritis|Dialysis|Rounding|Syndrome|Peritonitis|Kidney/ }).length).toBeGreaterThanOrEqual(INPATIENT_GUIDE_TOPICS.length);
  });

  it.each(INPATIENT_GUIDE_TOPICS)("%s uses the same flow without dropping chart facts or model answer lines", topic => {
    const { practiceSnapshot, sampleAssessmentPlan } = INPATIENT_SKILLS[topic];
    const layout = buildPracticeConsultLayout(topic, practiceSnapshot, sampleAssessmentPlan);
    const chart = [...layout.keyFacts, ...layout.chartDetails].sort((a, b) => a.id - b.id);
    expect(layout.question).toBe(practiceSnapshot[0].replace(/^Consult question:\s*/, ""));
    expect(layout.keyFacts).toHaveLength(3);
    expect(chart.map(row => row.value)).toEqual(practiceSnapshot.slice(1).map(line => line.replace(/^[^:]+:\s*/, "")));
    expect(layout.modelOneLiner).toBe(sampleAssessmentPlan[0].replace(/^Assessment:\s*/, ""));
    expect(layout.modelPlan).toEqual(sampleAssessmentPlan.slice(1));

    render(<WritePracticeView topic={topic} onBack={vi.fn()} onSelectTopic={vi.fn()} />);
    expect(screen.getByRole("heading", { name: topic === "AKI" ? "Acute Kidney Injury" : INPATIENT_GUIDES[topic].title })).toBeVisible();
    expect(screen.getByText(layout.question!)).toBeVisible();
    expect(screen.queryByRole("group", { name: "Model one-liner" })).not.toBeInTheDocument();
    for (const fact of layout.keyFacts) expect(screen.getByText(fact.value)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Start writing" }));
    const oneLiner = screen.getByRole("textbox", { name: "Your one-liner" });
    const plan = screen.getByRole("textbox", { name: "Your assessment & plan" });
    fireEvent.change(oneLiner, { target: { value: "My case summary" } });
    fireEvent.change(plan, { target: { value: "My fictional plan" } });
    fireEvent.click(screen.getByText("Key data and chart details"));
    for (const fact of layout.keyFacts) expect(screen.getByText(fact.value)).toBeVisible();
    expect(oneLiner).toHaveValue("My case summary");
    fireEvent.click(screen.getByRole("button", { name: "Compare with the model answer" }));
    expect(within(screen.getByRole("group", { name: "Model one-liner" })).getByText(layout.modelOneLiner)).toBeVisible();
    expect(screen.getByRole("group", { name: "Model assessment and plan" })).toBeVisible();
    expect(screen.getByText(layout.takeaway)).toBeVisible();
    expect(screen.getAllByRole("checkbox")).toHaveLength(WRITE_PRACTICE_RUBRIC.length);
  });

  it("never carries a draft or self-check to another topic", () => {
    const props = { onBack: vi.fn(), onSelectTopic: vi.fn() };
    const { rerender } = render(<WritePracticeView {...props} topic="GN" />);
    fireEvent.click(screen.getByRole("button", { name: "Start writing" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Your one-liner" }), { target: { value: "Only for GN" } });
    fireEvent.click(screen.getByRole("button", { name: "Compare with the model answer" }));
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    rerender(<WritePracticeView {...props} topic="Hyperkalemia" />);
    expect(screen.getByRole("heading", { name: "Read the case" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Start writing" }));
    expect(screen.getByRole("textbox", { name: "Your one-liner" })).toHaveValue("");
    fireEvent.change(screen.getByRole("textbox", { name: "Your one-liner" }), { target: { value: "Only for hyperkalemia" } });
    fireEvent.click(screen.getByRole("button", { name: "Compare with the model answer" }));
    expect(screen.getAllByRole("checkbox")[0]).not.toBeChecked();
  });

  it("lets AKI learners read, write with chart data, compare by note section, and edit without leaving", () => {
    const localBefore = Object.entries(window.localStorage);
    const sessionBefore = Object.entries(window.sessionStorage);
    const goBack = vi.fn();
    const onPickAnother = vi.fn();
    const practice = <WritePracticeView topic="AKI" onBack={goBack} onSelectTopic={vi.fn()} onPickAnother={onPickAnother} />;
    const { unmount } = render(practice);
    const step = (text: string) => {
      expect(within(screen.getByRole("list", { name: "Consult steps" })).getByText(text)).toHaveAttribute("aria-current", "step");
    };
    step("1. Read");
    expect(screen.getByText("Creatinine trend and labs")).toBeVisible();
    expect(screen.getByText(/Cr 1.9 .*2.6.*3.1 today/)).toBeVisible();
    expect(screen.queryByRole("group", { name: "Model one-liner" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Start writing" }));
    step("2. Write");
    expect(screen.getByRole("heading", { name: "Write your consult" })).toHaveFocus();
    const compare = screen.getByRole("button", { name: "Compare with the model answer" });
    expect(compare).toBeDisabled();
    const one = screen.getByRole("textbox", { name: "Your one-liner" });
    const plan = screen.getByRole("textbox", { name: "Your assessment & plan" });
    fireEvent.change(one, { target: { value: "Fictional urosepsis consult" } });
    fireEvent.click(screen.getByText("Key data and chart details"));
    expect(screen.getByText(/Cr 1.9 .*2.6.*3.1 today/)).toBeVisible();
    expect(one).toHaveValue("Fictional urosepsis consult");
    fireEvent.change(plan, { target: { value: "My fictional plan" } });
    fireEvent.click(compare);
    step("3. Compare");

    const oneComparison = within(screen.getByRole("region", { name: "One-liner comparison" }));
    const planComparison = within(screen.getByRole("region", { name: "Assessment and plan comparison" }));
    expect(oneComparison.getByText("Fictional urosepsis consult")).toBeVisible();
    expect(oneComparison.getByRole("group", { name: "Model one-liner" })).toBeVisible();
    expect(oneComparison.getAllByRole("checkbox")).toHaveLength(1);
    expect(planComparison.getByText("My fictional plan")).toBeVisible();
    expect(planComparison.getByRole("group", { name: "Model assessment and plan" })).toBeVisible();
    expect(planComparison.getAllByRole("checkbox")).toHaveLength(8);
    fireEvent.click(oneComparison.getByRole("checkbox"));
    expect(screen.getByText(/Lead with the creatinine timeline/)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Edit my draft" }));
    expect(screen.getByRole("textbox", { name: "Your one-liner" })).toHaveValue("Fictional urosepsis consult");
    expect(screen.getByRole("textbox", { name: "Your assessment & plan" })).toHaveValue("My fictional plan");
    fireEvent.click(screen.getByRole("button", { name: "Compare with the model answer" }));
    expect(within(screen.getByRole("region", { name: "One-liner comparison" })).getByRole("checkbox")).toBeChecked();

    fireEvent.click(screen.getByRole("button", { name: "Try another case" }));
    expect(onPickAnother).toHaveBeenCalledOnce();
    expect(goBack).not.toHaveBeenCalled();
    unmount();
    render(practice);
    fireEvent.click(screen.getByRole("button", { name: "Start writing" }));
    expect(screen.getByRole("textbox", { name: "Your one-liner" })).toHaveValue("");
    expect(Object.entries(window.localStorage)).toEqual(localBefore);
    expect(Object.entries(window.sessionStorage)).toEqual(sessionBefore);
  });

});

describe("InpatientGuideView", () => {
  it("shows the bedside sections and links to the free water deficit calculator", () => {
    const onOpenCalculator = vi.fn();
    const onPractice = vi.fn();
    render(<InpatientGuideView topic="Hypernatremia" onBack={() => {}} onOpenCalculator={onOpenCalculator} onPractice={onPractice} />);

    for (const title of ["Questions to Ask the Patient", "Exam: What to Look For", "Imaging & Key Tests", "Sample Written Assessment & Plan", "Presenting This Consult"]) {
      expect(screen.getByRole("button", { name: new RegExp(title) })).toBeInTheDocument();
    }
    fireEvent.click(screen.getByRole("button", { name: /Open Free Water Deficit calculator/ }));
    expect(onOpenCalculator).toHaveBeenCalledWith("fwd");
    fireEvent.click(screen.getByRole("button", { name: /Practice this consult/ }));
    expect(onPractice).toHaveBeenCalledWith("Hypernatremia");
  });

  it("teaches the add-back method in the acid-base guide", () => {
    render(<InpatientGuideView topic="Acid-Base" onBack={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Quick Lesson: The Add-Back Method/ }));
    expect(screen.getByText(/corrected HCO3 = measured HCO3 \+ ΔAG/)).toBeInTheDocument();
  });
});
