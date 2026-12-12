import { useState } from "react";
import { normalizeLearnerRotation, type LearnerRotation } from "../../utils/learnerRotation";
import { ConfirmSheet } from "./shared";
import { RotationDatesFields } from "./RotationDatesFields";

export function JoinRotationDates({ message, cohort, joining, serverError, onConfirm, onCancel }: {
  message: string; cohort: LearnerRotation | null; joining: boolean; serverError: string;
  onConfirm: (dates: LearnerRotation | null) => void; onCancel: () => void;
}) {
  const [start, setStart] = useState(cohort?.start ?? "");
  const [weeks, setWeeks] = useState(cohort?.weeks ?? 4);
  const [useCohort, setUseCohort] = useState(!cohort);
  const custom = normalizeLearnerRotation({ start, weeks });

  return (
    <ConfirmSheet title="Confirm your student account" message={message}
      confirmLabel={joining ? "Joining…" : "Join rotation"} cancelLabel="Edit details"
      confirmDisabled={joining || (!useCohort && !custom)} onConfirm={() => {
        if (useCohort || custom) onConfirm(useCohort ? null : custom);
      }} onCancel={() => { if (!joining) onCancel(); }}>
      <p style={{ marginTop: 0, fontSize: 14 }}>Use the dates your attending gave you. They set your module timing and Mid-Rotation Check-In. You can still browse all modules.</p>
      {!useCohort && <RotationDatesFields start={start} weeks={weeks} onStart={setStart} onWeeks={setWeeks} />}
      {!cohort && <label style={{ display: "block", marginTop: 12, fontSize: 14 }}>
        <input type="checkbox" checked={useCohort} onChange={event => setUseCohort(event.target.checked)} /> Follow the cohort schedule
      </label>}
      {serverError && <p role="alert">{serverError}</p>}
    </ConfirmSheet>
  );
}
