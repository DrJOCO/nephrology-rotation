import type { InpatientGuideTopic } from "./inpatientGuides";

// Presentation only: all values and model answers still come from inpatientSkills.
// Keys refer to the existing snapshot labels so reordering a case doesn't change
// which facts are featured.
const layouts = {
  AKI: {
    key: ["Background", "Labs", "Today"],
    takeaway: "Lead with the creatinine timeline: baseline, admission, and today. Then connect the timing to what happened to the patient.",
  },
  Hyponatremia: {
    key: ["Labs", "Exam", "Urine"],
    takeaway: "In your assessment, separate symptom severity, the sodium timeline, and your leading explanation. State what evidence supports each.",
  },
  Hyperkalemia: {
    key: ["Labs", "ECG", "Urine output"],
    takeaway: "Put immediate safety concerns before the likely cause. Make clear what you want checked again and when.",
  },
  Dialysis: {
    key: ["Background", "Hospital course", "Labs"],
    takeaway: "Explain why the team is considering dialysis today, not just why the patient has advanced kidney disease.",
  },
  "ESRD Inpatient": {
    key: ["Background", "Exam", "Labs"],
    takeaway: "Lead with the outpatient schedule, access, and dry weight. Then describe what changed in the hospital.",
  },
  GN: {
    key: ["HPI", "Labs", "Urine"],
    takeaway: "Connect the lung symptoms, creatinine trend, and urine findings in one sentence before listing possible causes.",
  },
  HRS: {
    key: ["Background", "HPI", "Labs"],
    takeaway: "Distinguish what you know about the kidney injury from what you still need to check before naming its cause.",
  },
  "Contrast AKI": {
    key: ["HPI", "Labs", "Exam"],
    takeaway: "Anchor the creatinine change to the procedure timeline. Explain which other contributors you considered.",
  },
  Rhabdo: {
    key: ["HPI", "Labs", "ECG"],
    takeaway: "Name the muscle injury and the urgent electrolyte concern separately so your first recommendation is easy to find.",
  },
  Cardiorenal: {
    key: ["HPI", "Today", "Labs"],
    takeaway: "Describe the congestion and response to treatment alongside the creatinine trend, not as separate stories.",
  },
  DKD: {
    key: ["Background", "Trend", "Meds"],
    takeaway: "Put the kidney function and albuminuria trends side by side. Use them to explain why nephrology was consulted now.",
  },
  "PD Peritonitis": {
    key: ["HPI", "Exam", "Effluent"],
    takeaway: "Lead with the PD symptoms and the effluent findings that support your working diagnosis.",
  },
  "Acid-Base": {
    key: ["HPI", "Labs", "Exam"],
    takeaway: "State the primary disorder first, then show which numbers made you consider a second process.",
  },
  Hypernatremia: {
    key: ["Background", "Labs", "Urine"],
    takeaway: "Tie the sodium timeline to access to water and losses. State when you would recheck the sodium.",
  },
  Hypercalcemia: {
    key: ["HPI", "Labs", "ECG"],
    takeaway: "Explain the urgency using the symptoms and calcium level before moving to the cause.",
  },
  Obstruction: {
    key: ["Bladder scan", "Labs", "Imaging"],
    takeaway: "Link the strongest evidence of obstruction to your first action, then say what changes you would monitor afterward.",
  },
  "Transplant AKI": {
    key: ["Background", "Meds", "Labs"],
    takeaway: "Include transplant timing, baseline creatinine, and immunosuppression before ranking the possible causes.",
  },
  AIN: {
    key: ["Meds", "Labs", "Urine"],
    takeaway: "Build a timeline for each plausible drug exposure and the creatinine rise. Don’t present that timeline as proof by itself.",
  },
} satisfies Record<InpatientGuideTopic, { key: string[]; takeaway: string }>;

const labels: Record<string, string | undefined> = {
  HPI: "Admission and exposures",
  Meds: "Medications",
  Urine: "Urine studies",
  Exam: "Exam and vitals",
  ECG: "ECG",
  Effluent: "PD effluent",
};

export function buildPracticeConsultLayout(
  topic: InpatientGuideTopic, snapshot: readonly string[], answer: readonly string[],
) {
  const rows = snapshot.map((line, idx) => {
    const divider = line.indexOf(":");
    const label = divider > 0 ? line.slice(0, divider) : "";
    return { id: idx, label, value: divider > 0 ? line.slice(divider + 1).trim() : line };
  });
  const layout = layouts[topic];
  const question = rows.find(row => row.label === "Consult question");
  const facts = rows.filter(row => row !== question);
  const featured = layout.key.flatMap(label => facts.filter(row => row.label === label));
  const keyFacts = featured.length ? featured : facts.slice(0, 3);
  function displayFact(row: typeof facts[number]) {
    const akiLabel = topic === "AKI" ? ({
      Background: "Background and baseline creatinine", Labs: "Creatinine trend and labs",
      Today: "Vitals, volume exam and urine output", Imaging: "Renal ultrasound",
    } as Record<string, string>)[row.label] : undefined;
    return { ...row, label: akiLabel || labels[row.label] || row.label || "Chart note" };
  }
  const [first = "", ...rest] = answer;
  const hasOneLiner = /^Assessment:\s/i.test(first);
  return {
    question: question?.value,
    keyFacts: keyFacts.map(displayFact),
    chartDetails: facts.filter(row => !keyFacts.includes(row)).map(displayFact),
    modelOneLiner: hasOneLiner ? first.replace(/^Assessment:\s*/i, "") : "",
    modelPlan: hasOneLiner ? rest : [...answer],
    takeaway: layout.takeaway,
  };
}
