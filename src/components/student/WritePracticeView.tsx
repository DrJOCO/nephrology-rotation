import PracticeConsultExercise from "./PracticeConsultExercise";
import { T } from "../../data/constants";
import { INPATIENT_GUIDES, INPATIENT_GUIDE_TOPICS, type InpatientGuideTopic } from "../../data/inpatientGuides";
import { INPATIENT_SKILLS } from "../../data/inpatientSkills";
import { useIsMobile } from "../../utils/helpers";
import { InfoBar } from "./shared";
import { GuideBody, GuideHeader, GuideShell } from "./GuideShell";

// "Write It, Then Compare": students read a fictional chart snapshot, write a
// one-liner and an assessment & plan, then compare with the model answer and
// self-check against a rubric. Nothing typed here is stored or sent anywhere —
// it lives only in component state and is gone when the student leaves.

export const WRITE_PRACTICE_RUBRIC = [
  "One-liner has age, key background, the problem, and the time course",
  "Named the problem with its severity or stage",
  "Gave the most likely cause with 2–3 supporting facts",
  "Said why at least one alternative is less likely",
  "Stated urgency (e.g., dialysis indicated — yes or no)",
  "Recommendations are numbered and specific (drug, dose, route, frequency)",
  "Named what to stop or avoid",
  "Included monitoring with timing",
  "Included an if/then contingency plan",
];

interface Props {
  topic?: InpatientGuideTopic;
  onBack: () => void;
  onSelectTopic: (topic: InpatientGuideTopic) => void;
  onPickAnother?: () => void;
}

function TopicPicker({ onSelectTopic }: { onSelectTopic: (topic: InpatientGuideTopic) => void }) {
  const isMobile = useIsMobile();
  return (
    <section aria-label="Fictional consult cases" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 8 }}>
      {INPATIENT_GUIDE_TOPICS.filter(t => INPATIENT_SKILLS[t]).map(t => {
        const guide = INPATIENT_GUIDES[t];
        return (
          <button key={t} type="button" onClick={() => onSelectTopic(t)}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, background: T.card, borderRadius: 12, border: `1px solid ${T.line}`, cursor: "pointer", textAlign: "left" }}>
            <span style={{ fontSize: 20, flexShrink: 0 }}>{guide.icon}</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, color: T.ink, fontSize: 13, lineHeight: 1.3 }}>{guide.title}</div>
              <div style={{ fontSize: 13, color: T.sub, marginTop: 2, lineHeight: 1.4 }}>{INPATIENT_SKILLS[t].practiceSnapshot[0]?.replace(/^Consult question:\s*/, "")}</div>
            </div>
          </button>
        );
      })}
    </section>
  );
}

export default function WritePracticeView({ topic, onBack, onSelectTopic, onPickAnother }: Props) {
  if (topic && INPATIENT_SKILLS[topic]) {
    // Changing or leaving a case must clear private drafts and self-checks.
    return <PracticeConsultExercise key={topic} topic={topic} onBack={onBack}
      onPickAnother={onPickAnother || onBack} rubric={WRITE_PRACTICE_RUBRIC} />;
  }
  return (
    <GuideShell onBack={onBack}>
      <GuideHeader eyebrow="Write It, Then Compare" icon="📝" title="Practice Consults" description="Pick a consult. Read the chart, write your one-liner and assessment & plan, then compare with a model answer." />
      <GuideBody>
        <InfoBar label="How it works" tone="info">These are fictional cases. Writing it yourself first — even roughly — is what builds the skill. Nothing you type is saved.</InfoBar>
        <TopicPicker onSelectTopic={onSelectTopic} />
      </GuideBody>
    </GuideShell>
  );
}
