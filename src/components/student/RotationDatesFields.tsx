import { useId } from "react";
import { T } from "../../data/constants";
import { learnerRotationEnd, normalizeLearnerRotation } from "../../utils/learnerRotation";
import { inputLabel, inputStyle } from "./shared";

export function RotationDatesFields({ start, weeks, onStart, onWeeks }: {
  start: string; weeks: number; onStart: (value: string) => void; onWeeks: (value: number) => void;
}) {
  const id = useId();
  const end = learnerRotationEnd(normalizeLearnerRotation({ start, weeks }));
  const formattedEnd = end ? new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(end + "T00:00:00Z")) : null;

  return (
    <div style={{ display: "grid", gap: 10 }}>
      <label htmlFor={id + "-start"} style={inputLabel}>
        Rotation start
        <input id={id + "-start"} type="date" min="2000-01-01" max="2099-12-31" value={start}
          onChange={event => onStart(event.target.value)} style={{ ...inputStyle, marginTop: 4 }} />
      </label>
      <label htmlFor={id + "-weeks"} style={inputLabel}>
        Rotation length
        <select id={id + "-weeks"} value={weeks} onChange={event => onWeeks(Number(event.target.value))}
          style={{ ...inputStyle, marginTop: 4 }}>
          {[1, 2, 3, 4].map(week => <option key={week} value={week}>{week} {week === 1 ? "week" : "weeks"}</option>)}
        </select>
      </label>
      <p role="status" style={{ margin: 0, fontSize: 13, color: T.sub }}>
        {formattedEnd ? <>Last rotation day: <strong>{formattedEnd}</strong></> : "Enter a start date to see the last rotation day."}
      </p>
    </div>
  );
}
