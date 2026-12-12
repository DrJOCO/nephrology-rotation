import { INPATIENT_GUIDE_TOPICS } from "../../data/inpatientGuides";
import type { SubView } from "../../types";
import { Button } from "./shared";

// Only exact matches: a related guide need not be the same fictional case.
// Pass the topic alone; never copy a consult record into writing practice.
export default function PracticeConsultButton({ topic, navigate }: {
  topic: string;
  navigate: (tab: string, view?: SubView) => void;
}) {
  if (!INPATIENT_GUIDE_TOPICS.some(id => id === topic)) return null;
  return (
    <Button size="sm" tone="success" style={{ minHeight: 40 }}
      onClick={() => navigate("library", { type: "writePractice", topic })}>
      Practice this consult (fictional)
    </Button>
  );
}
