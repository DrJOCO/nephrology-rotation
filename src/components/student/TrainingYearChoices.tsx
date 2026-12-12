import { T } from "../../data/constants";

export const STUDENT_YEAR_OPTIONS = ["MS3", "MS4"] as const;

export default function TrainingYearChoices({ value, onChange, optional = false, disabled = false }: {
  value: string; onChange: (year: string) => void; optional?: boolean; disabled?: boolean;
}) {
  return <fieldset disabled={disabled} style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
    <legend style={{ color: T.ink, fontWeight: 700, fontSize: 14, padding: 0, marginBottom: 7 }}>
      Training year {optional && <span style={{ color: T.sub, fontWeight: 500 }}>(optional)</span>}
    </legend>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {STUDENT_YEAR_OPTIONS.map((year, index) => (
        <label key={year} style={{ display: "flex", alignItems: "center", gap: 6, border: `1px solid ${value === year ? T.brand : T.line}`,
          borderRadius: 8, minHeight: 48, padding: "6px 8px", background: value === year ? T.brandBg : T.card, cursor: "pointer" }}>
          <input name="student-training-year" type="radio" value={year} checked={value === year} onChange={() => onChange(year)} style={{ margin: 0, accentColor: T.brand }} />
          <span style={{ color: T.ink, fontSize: 14, lineHeight: 1.25 }}><strong>{year}</strong><br />
            <span style={{ fontSize: 12, color: T.sub }}>{index === 0 ? "Third year" : "Fourth year"}</span>
          </span>
        </label>
      ))}
    </div>
    {optional && <div style={{ fontSize: 12, marginTop: 6, color: T.sub }}>
      Choose your medical school year if it applies. You can change it under Profile.
      {STUDENT_YEAR_OPTIONS.some(year => year === value) && <button type="button" onClick={() => onChange("")}
        style={{ border: 0, background: "transparent", color: T.brand, fontSize: 12, cursor: "pointer", marginLeft: 4, padding: "6px 0" }}>Clear selection</button>}
    </div>}
  </fieldset>;
}
