import { useEffect, useRef, useState, type CSSProperties } from "react";
import { T } from "../../data/constants";
import { INPATIENT_GUIDES, type InpatientGuideTopic } from "../../data/inpatientGuides";
import { INPATIENT_SKILLS } from "../../data/inpatientSkills";
import { buildPracticeConsultLayout } from "../../data/practiceConsultLayout";
import { GuideBody, GuideExample, GuideHeader } from "./GuideShell";
import { BackButton, Button, EduDisclaimer, InfoBar } from "./shared";

type Fact = { id: number; label: string; value: string };
type Step = "Read" | "Write" | "Compare";
const panel: CSSProperties = { background: T.card, border: `1px solid ${T.line}`, borderRadius: 12, minWidth: 0, padding: 12 };
const heading: CSSProperties = { fontFamily: T.serif, fontSize: 18, color: T.ink, margin: 0, scrollMarginTop: 80 };
const note: CSSProperties = { fontSize: 14, lineHeight: 1.55, color: T.ink, margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" };
const textarea: CSSProperties = {
  width: "100%", boxSizing: "border-box", border: `1px solid ${T.line}`, borderRadius: 8,
  background: T.card, color: T.ink, fontFamily: T.sans, fontSize: 16, lineHeight: 1.5,
  padding: "9px 12px", resize: "vertical",
};

function KeyData({ facts }: { facts: Fact[] }) {
  return <dl style={{ display: "grid", gap: 8, margin: 0 }}>
    {facts.map(({ id, label, value }) => (
      <div key={id} style={{ ...panel, padding: "8px 12px" }}>
        <dt style={{ fontSize: 12, fontWeight: 700, color: T.sub }}>{label}</dt>
        <dd style={{ ...note, marginTop: 3 }}>{value}</dd>
      </div>
    ))}
  </dl>;
}
function ChartDetails({ facts }: { facts: Fact[] }) {
  return <div style={{ display: "grid", gap: 6 }}>
    {facts.map(({ id, label, value }) => (
      <details key={id} style={panel}>
        <summary style={{ color: T.ink, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{label}</summary>
        <p style={{ ...note, marginTop: 6 }}>{value}</p>
      </details>
    ))}
  </div>;
}

export default function PracticeConsultExercise({ topic, onBack, onPickAnother, rubric }: {
  topic: InpatientGuideTopic; onBack: () => void; onPickAnother: () => void; rubric: readonly string[];
}) {
  const guide = INPATIENT_GUIDES[topic];
  const skills = INPATIENT_SKILLS[topic];
  const { question, keyFacts, chartDetails, modelOneLiner, modelPlan, takeaway } =
    buildPracticeConsultLayout(topic, skills.practiceSnapshot, skills.sampleAssessmentPlan);
  // Draft and rubric are private in-memory state for this mounted exercise only.
  const [step, setStep] = useState<Step>("Read");
  const [oneLiner, setOneLiner] = useState("");
  const [plan, setPlan] = useState("");
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const focusAfterStep = useRef(false);
  const stepRail = useRef<HTMLOListElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);

  function go(step: Step) {
    focusAfterStep.current = true;
    setStep(step);
  }
  useEffect(() => {
    if (focusAfterStep.current) {
      focusAfterStep.current = false;
      stepHeading.current?.focus({ preventScroll: true });
      stepRail.current?.scrollIntoView?.({ block: "start" });
    }
  }, [step]);

  function checks(items: readonly string[]) {
    return <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
      <legend style={{ color: T.sub, fontSize: 13, fontWeight: 700, padding: 0 }}>Check what your draft includes</legend>
      {items.map(item => <label key={item} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 0", ...note, cursor: "pointer" }}>
        <input type="checkbox" checked={checked.has(item)} onChange={e => {
          const value = e.currentTarget.checked;
          setChecked(old => {
            const next = new Set(old);
            if (value) next.add(item); else next.delete(item);
            return next;
          });
        }} style={{ margin: "4px 0 0" }} />
        <span>{item}</span>
      </label>)}
    </fieldset>;
  }

  return <div style={{ padding: 16 }}>
    <BackButton onClick={onBack} label="Exit case" placement="inline" style={{ margin: "0 0 12px" }} />
    <GuideHeader eyebrow="Practice Consults · Fictional case" title={topic === "AKI" ? "Acute Kidney Injury" : guide.title} icon={guide.icon} />
    <GuideBody>
      <ol ref={stepRail} aria-label="Consult steps" style={{ scrollMarginTop: 62, display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6, listStyle: "none", padding: 0, margin: 0 }}>
        {(["Read", "Write", "Compare"] as const).map((name, i) => <li key={name} aria-current={step === name ? "step" : undefined} style={{
          textAlign: "center", padding: "8px 2px", borderRadius: 8, background: step === name ? T.brandBg : T.surface2,
          color: step === name ? T.brand : T.sub, fontSize: 13, fontWeight: step === name ? 800 : 500,
          border: `1px solid ${step === name ? T.brand : T.line}`,
        }}>{i + 1}. {name}</li>)}
      </ol>
      <h3 ref={stepHeading} tabIndex={-1} style={heading}>
        {step === "Read" ? "Read the case" : step === "Write" ? "Write your consult" : "Compare your consult"}
      </h3>
      {step !== "Compare" && question && <InfoBar label="Consult question" tone="neutral">{question}</InfoBar>}
      {step === "Read" && <>
        <KeyData facts={keyFacts} />
        <ChartDetails facts={chartDetails} />
        <div><Button style={{ minHeight: 44 }} onClick={() => go("Write")}>Start writing</Button></div>
      </>}
      {step === "Write" && <>
        <p style={{ ...note, fontSize: 13, color: T.sub }}>Use fictional details only. Your draft isn’t saved or sent and clears when you leave this exercise.</p>
        <details style={{ ...panel, background: T.surface2 }}>
          <summary style={{ fontSize: 15, color: T.ink, fontWeight: 700, cursor: "pointer" }}>Key data and chart details</summary>
          <div style={{ display: "grid", gap: 8, marginTop: 10 }}><KeyData facts={keyFacts} /><ChartDetails facts={chartDetails} /></div>
        </details>
        <div style={{ display: "grid", gap: 6 }}>
          <label htmlFor="practice-one-liner" style={{ ...note, fontWeight: 700 }}>Your one-liner</label>
          <textarea id="practice-one-liner" rows={3} style={textarea} autoComplete="off" value={oneLiner}
            placeholder="Relevant background, reason for consult, and time course"
            onChange={e => setOneLiner(e.target.value)} />
        </div>
        <div style={{ display: "grid", gap: 6 }}>
          <label htmlFor="practice-plan" style={{ ...note, fontWeight: 700 }}>Your assessment &amp; plan</label>
          <textarea id="practice-plan" rows={5} style={textarea} autoComplete="off" value={plan}
            placeholder="Most likely cause, why, urgency, and what you recommend"
            onChange={e => setPlan(e.target.value)} />
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Button style={{ minHeight: 44 }} onClick={() => go("Compare")} disabled={!oneLiner.trim() && !plan.trim()}>Compare with the model answer</Button>
          <Button style={{ minHeight: 44 }} variant="outline" onClick={() => go("Read")}>Read the case again</Button>
        </div>
      </>}
      {step === "Compare" && <>
        <p style={{ ...note, color: T.sub }}>This is a self-check, not a grade. {checked.size} of {rubric.length} checked.</p>
        <section aria-label="One-liner comparison" style={{ display: "grid", gap: 8 }}>
          <h4 style={heading}>One-liner</h4>
          <div style={panel}><strong>Your one-liner</strong><p style={note}>{oneLiner.trim() || "No one-liner written yet."}</p></div>
          <div><h5 style={{ ...note, fontWeight: 700, marginBottom: 5 }}>Model one-liner</h5><GuideExample lines={[modelOneLiner || "No separate model one-liner for this case."]} label="Model one-liner" /></div>
          {checks(rubric.slice(0, 1))}
        </section>
        <section aria-label="Assessment and plan comparison" style={{ display: "grid", gap: 8 }}>
          <h4 style={heading}>Assessment &amp; plan</h4>
          <div style={panel}><strong>Your assessment &amp; plan</strong><p style={note}>{plan.trim() || "No assessment & plan written yet."}</p></div>
          <div><h5 style={{ ...note, fontWeight: 700, marginBottom: 5 }}>Model assessment &amp; plan</h5><GuideExample lines={modelPlan} label="Model assessment and plan" /></div>
          {checks(rubric.slice(1))}
        </section>
        <InfoBar label="Take this to rounds" tone="info">{takeaway}</InfoBar>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Button style={{ minHeight: 44 }} variant="outline" onClick={() => go("Write")}>Edit my draft</Button>
          <Button style={{ minHeight: 44 }} onClick={onPickAnother}>Try another case</Button>
        </div>
      </>}
    </GuideBody>
    <EduDisclaimer />
  </div>;
}
