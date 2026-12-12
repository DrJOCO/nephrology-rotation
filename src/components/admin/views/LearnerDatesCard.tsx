import { useState } from "react";
import { T } from "../../../data/constants";
import { normalizeLearnerRotation, type LearnerRotation } from "../../../utils/learnerRotation";
import { RotationDatesFields } from "../../student/RotationDatesFields";
import { Button } from "../ui/Button";

export function LearnerDatesCard({ override, cohort, save }: {
  override: LearnerRotation | null; cohort: LearnerRotation | null;
  save: (dates: LearnerRotation | null) => Promise<void>;
}) {
  const initial = override ?? cohort;
  const [start, setStart] = useState(initial?.start ?? "");
  const [weeks, setWeeks] = useState(initial?.weeks ?? 4);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dates = normalizeLearnerRotation({ start, weeks });
  const changed = Boolean(dates && (dates.start !== override?.start || dates.weeks !== override?.weeks));

  async function submit(value: LearnerRotation | null) {
    setBusy(true);
    setError("");
    try { await save(value); }
    catch (e) { setError(e instanceof Error && e.message.startsWith("Reconnect") ? e.message : "Could not save dates. Check your connection and rotation access, then retry."); }
    finally { setBusy(false); }
  }

  return (
    <section aria-label="Student rotation dates" style={{ background: T.bg, borderRadius: 12, padding: 14, border: `1px solid ${T.line}` }}>
      <h3 style={{ fontSize: 14, margin: "0 0 6px", color: T.ink }}>Rotation dates</h3>
      <p style={{ fontSize: 13, color: T.sub, lineHeight: 1.5, margin: "0 0 10px" }}>
        {override ? "Using this student’s dates." : "Following the cohort schedule."} Changing dates does not reset progress.
      </p>
      <RotationDatesFields start={start} weeks={weeks} onStart={setStart} onWeeks={setWeeks} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
        <Button disabled={busy || !changed} onClick={() => { if (dates) void submit(dates); }}>{busy ? "Saving…" : "Save student dates"}</Button>
        {override && <Button disabled={busy} onClick={() => { void submit(null); }}>Use cohort dates</Button>}
      </div>
      {error && <p role="alert" style={{ marginBottom: 0, color: T.danger }}>{error}</p>}
    </section>
  );
}
