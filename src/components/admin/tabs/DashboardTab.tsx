import { effectiveLearnerTiming } from "../../../utils/learnerRotation";
import { buildRoundsTeaching } from "../lib/roundsTeaching";
import React, { useEffect, useState } from "react";
import { ArrowRight, Check, GraduationCap, MessageCircle, RefreshCw, X } from "lucide-react";
import { T, TOPICS } from "../../../data/constants";
import type { NavigateFn, ArticlesData } from "../types";
import type { AdminStudent, SharedSettings } from "../../../types";
import type { AdminConfirmOptions, AdminToastTone } from "../shared";
import { buildCohortTeachingSignals, buildCohortCompetencyNeeds } from "../lib/cohort";
import { buildAdminAssessmentSignal } from "../lib/student-analytics";
import { buildExposureCurriculumGap } from "../lib/exposure";
import { buildDuplicateNameGroups } from "../lib/duplicates";
import { getMinutesSince } from "../lib/format";
import { Icon } from "../../student/Icon";
import { MID_ROTATION_CHECK_IN, rotationCheckInPhase } from "../../../utils/rotationCheckIn";
import { Section } from "../../student/shared";
import type { StoredFeedbackEntry } from "../../../utils/feedback";

// Coarse relative-time label for feedback entries — mirrors the granularity
// admins already see via getSyncTone (minutes / hours / days), no need for a
// full formatting library here.
function relativeTimeLabel(createdAt: string): string {
  const minutes = getMinutesSince(createdAt);
  if (minutes === null) return "";
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function FeedbackSection({
  rotationCode, studentFeedback, studentFeedbackLoaded, studentFeedbackLoading, onLoadStudentFeedback, onDismissStudentFeedback,
}: {
  rotationCode: string;
  studentFeedback: StoredFeedbackEntry[];
  studentFeedbackLoaded: boolean;
  studentFeedbackLoading: boolean;
  onLoadStudentFeedback: () => void;
  onDismissStudentFeedback: (entryId: string) => void;
}) {
  // Load on section open (mount) — cheap one-shot fetch rather than a
  // realtime listener, per spec.
  useEffect(() => {
    if (!rotationCode || studentFeedbackLoaded) return;
    onLoadStudentFeedback();
  }, [rotationCode, studentFeedbackLoaded, onLoadStudentFeedback]);

  if (!rotationCode) return null;

  return (
    <Section
      eyebrow="Student feedback"
      title={
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Icon as={MessageCircle} size={18} color={T.ink} />
          What students are flagging.
          {studentFeedback.length > 0 && (
            <span style={{ fontFamily: T.mono, fontSize: 12, fontWeight: 700, color: T.brandInk, background: T.brand, borderRadius: 999, padding: "2px 8px" }}>
              {studentFeedback.length}
            </span>
          )}
        </span>
      }
      description="One-tap in-app reports, newest first. Dismiss once reviewed."
      action={
        <button
          onClick={onLoadStudentFeedback}
          disabled={studentFeedbackLoading}
          style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", background: T.card, color: T.ink, border: `1px solid ${T.line}`, borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: studentFeedbackLoading ? "wait" : "pointer" }}
        >
          <Icon as={RefreshCw} size={14} color={T.ink} />
          {studentFeedbackLoading ? "Refreshing…" : "Refresh"}
        </button>
      }
    >
      {studentFeedback.length === 0 ? (
        <div style={{ padding: "14px 4px", fontSize: 13, color: T.sub, fontStyle: "italic" }}>
          {studentFeedbackLoaded ? "No feedback yet." : "Loading…"}
        </div>
      ) : (
        <div style={{ display: "grid", gap: 8 }}>
          {studentFeedback.map((entry) => (
            <div key={entry.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start", background: T.card, border: `1px solid ${T.line}`, borderRadius: 10, padding: 12 }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontFamily: T.mono, fontSize: 11, fontWeight: 700, color: T.info, background: T.infoBg, borderRadius: 6, padding: "2px 8px", textTransform: "uppercase", letterSpacing: 0.4 }}>
                    {entry.tag}
                  </span>
                  <span style={{ fontSize: 12, color: T.muted }}>{entry.page}</span>
                  <span style={{ fontSize: 12, color: T.muted }}>· {relativeTimeLabel(entry.createdAt)}</span>
                </div>
                {entry.note && (
                  <div style={{ fontSize: 13, color: T.ink, lineHeight: 1.5, marginBottom: 4 }}>{entry.note}</div>
                )}
                <div style={{ fontSize: 12, color: T.sub, fontWeight: 600 }}>{entry.name}</div>
              </div>
              <button
                onClick={() => onDismissStudentFeedback(entry.id)}
                aria-label={`Dismiss feedback from ${entry.name}`}
                title="Dismiss"
                style={{ background: "transparent", border: `1px solid ${T.line}`, borderRadius: 8, minHeight: 32, minWidth: 32, cursor: "pointer", color: T.muted, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
              >
                <Icon as={X} size={14} color={T.muted} />
              </button>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

function TypeBlock({ eyebrow, leadWord, italicWord, helper }: { eyebrow: string; leadWord: string; italicWord: string; helper: string }) {
  return (
    <div>
      <div style={{ fontFamily: T.mono, fontSize: 11, color: T.muted, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 6 }}>
        {eyebrow}
      </div>
      <div style={{ fontFamily: T.serif, fontSize: 22, fontWeight: 700, color: T.ink, lineHeight: 1.2, marginBottom: 6 }}>
        {leadWord}
        {italicWord && (
          <>
            {leadWord ? " " : ""}
            <span style={{ fontStyle: "italic", fontWeight: 600 }}>{italicWord}</span>
          </>
        )}
      </div>
      <div style={{ fontSize: 13, color: T.sub, lineHeight: 1.5 }}>{helper}</div>
    </div>
  );
}

export function DashboardTab({
  students, navigate, settings, articles, rotationCode,
  studentFeedback, studentFeedbackLoaded, studentFeedbackLoading, onLoadStudentFeedback, onDismissStudentFeedback,
}: {
  students: AdminStudent[];
  setStudents: React.Dispatch<React.SetStateAction<AdminStudent[]>>;
  navigate: NavigateFn;
  rotationCode: string;
  settings: SharedSettings;
  articles: ArticlesData;
  writeStudentToFirestore: (studentId: string, data: Record<string, unknown>) => void;
  requestConfirm: (options: AdminConfirmOptions) => Promise<boolean>;
  showToast: (message: string, tone?: AdminToastTone) => void;
  studentFeedback: StoredFeedbackEntry[];
  studentFeedbackLoaded: boolean;
  studentFeedbackLoading: boolean;
  onLoadStudentFeedback: () => void;
  onDismissStudentFeedback: (entryId: string) => void;
}) {
  const [showInvite, setShowInvite] = useState(false);
  const [inviteCopied, setInviteCopied] = useState(false);
  const inviteText = rotationCode ? `Join the Nephrology Rotation app: ${window.location.origin}/\nVerify your email and enter rotation code: ${rotationCode}` : "";
  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(inviteText);
      setInviteCopied(true);
    } catch {
      setShowInvite(true);
      setInviteCopied(false);
    }
  }
  const activeStudents = students.filter(s => s.status === "active");
  const roundsTopics = rotationCode ? buildRoundsTeaching(activeStudents) : [];
  const teachingSignals = buildCohortTeachingSignals(activeStudents);
  const domainNeeds = buildCohortCompetencyNeeds(activeStudents, settings, articles);
  const exposureGap = activeStudents.length > 0 ? buildExposureCurriculumGap(activeStudents, articles) : null;
  const missingPre = activeStudents.filter((student) => !student.preScore);
  const eligibleForCheckIn = activeStudents.filter(student => {
    const timing = effectiveLearnerTiming(student.learnerRotation, settings);
    const phase = rotationCheckInPhase(timing.rotationStart, timing.totalWeeks);
    return phase === "open" || phase === "wrap-up";
  });
  const checkInOpen = eligibleForCheckIn.length > 0;
  const pendingCheckIn = eligibleForCheckIn.filter(student => !student.postScore);
  const teachingFollowUps = activeStudents
    .map((student) => ({ student, assessment: buildAdminAssessmentSignal(student) }))
    .filter((entry) => entry.assessment?.summary);
  const duplicateNameGroups = buildDuplicateNameGroups(activeStudents);
  const attentionItems = [
    ...duplicateNameGroups.slice(0, 1).map((group) => ({
      key: `duplicate-${group[0].name}`,
      tag: "ROSTER",
      sentence: `${duplicateNameGroups.length} duplicate-name group${duplicateNameGroups.length === 1 ? " needs" : "s need"} review. First: ${group[0].name}.`,
      action: () => navigate("students", { type: "reviewDuplicates" }),
    })),
    ...missingPre.slice(0, 2).map((student) => ({
      key: `pre-${student.studentId}`,
      tag: "Baseline",
      sentence: `${student.name} has no baseline assessment yet.`,
      action: () => navigate("students", { type: "studentDetail", id: String(student.id) }),
    })),
    ...teachingFollowUps.slice(0, 2).map(({ student, assessment }) => ({
      key: `teach-${student.studentId}`,
      tag: "Teaching",
      sentence: assessment?.summary
        ? `${student.name} — teach next: ${assessment.summary.recommendedArea.label}${assessment.summary.recommendedArea.missedTopics[0] ? ` (${assessment.summary.recommendedArea.missedTopics[0]})` : ""}.`
        : `${student.name} — targeted follow-up.`,
      action: () => navigate("students", { type: "studentDetail", id: String(student.id) }),
    })),
  ].slice(0, 8);

  const teachingFocus = teachingSignals.focusAreas[0];
  const competencyFocus = domainNeeds[0];

  return (
    <div style={{ padding: 16 }}>
      <section aria-label="Current rotation" style={{ marginBottom: 16, padding: 14, borderRadius: 12, border: `1px solid ${T.line}`, background: T.card }}>
        <h1 style={{ fontFamily: T.serif, fontSize: 24, margin: "0 0 6px", color: T.ink }}>Today</h1>
        <div style={{ color: T.sub, fontSize: 14, marginBottom: 10 }}>
          {rotationCode ? <>Current rotation <strong>{rotationCode}</strong> · {activeStudents.length} active</> : "Connect to a rotation to see your roster and follow-ups."}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {rotationCode && <button type="button" onClick={() => void copyInvite()} style={{ color: T.brandInk, background: T.brand, border: 0, borderRadius: 8, minHeight: 44, padding: "8px 12px", fontWeight: 700, cursor: "pointer" }}>Copy student invite</button>}
          <button type="button" onClick={() => navigate("rotation")} style={{ minHeight: 44, color: T.brand, background: T.card, border: `1px solid ${T.line}`, borderRadius: 8, padding: "8px 12px", fontWeight: 700, cursor: "pointer" }}>{rotationCode ? "Manage rotation" : "Open rotation workspace"}</button>
        </div>
        {inviteCopied && <p role="status" style={{ color: T.success, margin: "8px 0 0", fontSize: 13 }}>Student invite copied. Nothing was sent.</p>}
        {showInvite && <textarea aria-label="Student invite text" readOnly value={inviteText} onFocus={e => e.currentTarget.select()} rows={3}
          style={{ width: "100%", boxSizing: "border-box", marginTop: 8, color: T.ink, fontSize: 16 }} />}
      </section>
      {activeStudents.length > 0 && (
        <Section eyebrow="Attention queue" title="What needs you first.">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            <button type="button" onClick={() => navigate("students", { type: "needsAttention" })}
              style={{ minHeight: 44, color: T.brand, background: T.card, border: `1px solid ${T.line}`, borderRadius: 8, padding: "8px 12px", fontWeight: 700, cursor: "pointer" }}>
              See all students who need attention
            </button>
          </div>
          {checkInOpen && <p style={{ fontSize: 13, color: T.sub, lineHeight: 1.45, margin: "0 0 10px" }}>
            {MID_ROTATION_CHECK_IN}: {eligibleForCheckIn.length - pendingCheckIn.length} of {eligibleForCheckIn.length} eligible active students completed it.
          </p>}


          {attentionItems.length > 0 ? (
            <div style={{ display: "grid", gap: 0 }}>
              {attentionItems.map((item, i) => (
                <button
                  key={item.key}
                  onClick={item.action}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "80px 1fr auto",
                    alignItems: "center",
                    gap: 16,
                    padding: "14px 4px",
                    borderTop: i === 0 ? "none" : `1px solid ${T.line}`,
                    background: "transparent",
                    border: "none",
                    borderBottom: "none",
                    width: "100%",
                    textAlign: "left",
                    cursor: "pointer",
                    fontFamily: T.sans,
                  }}
                >
                  <span style={{ fontFamily: T.mono, fontSize: 11, color: T.muted, letterSpacing: 1, textTransform: "uppercase" }}>{item.tag}</span>
                  <span style={{ fontSize: 14, color: T.ink, lineHeight: 1.5 }}>{item.sentence}</span>
                  <Icon as={ArrowRight} size={18} color={T.brand} />
                </button>
              ))}
            </div>
          ) : (
            <div style={{ padding: "14px 4px", fontSize: 13, color: T.sub, fontStyle: "italic" }}>
              No baseline or roster follow-ups right now.
            </div>
          )}
        </Section>
      )}

      {rotationCode && <section aria-label="What to teach on rounds this week" style={{
        marginBottom: 16, background: T.card, border: `1px solid ${T.line}`, borderRadius: 12, padding: 14,
      }}>
        <h2 style={{ fontFamily: T.serif, fontSize: 20, color: T.ink, margin: "0 0 5px" }}>What to teach on rounds this week</h2>
        {roundsTopics.length ? <>
          <p style={{ fontSize: 13, color: T.sub, margin: "0 0 8px" }}>Shared gaps from the last 7 days of in-app answers. This is a teaching cue, not a grade.</p>
          <ul style={{ display: "grid", gap: 8, listStyle: "none", margin: 0, padding: 0 }}>
            {roundsTopics.map(({ label, missed, answered, practice }) => <li key={label} style={{
              minWidth: 0, borderTop: `1px solid ${T.line}`, paddingTop: 8, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between",
            }}>
              <div><strong style={{ color: T.ink, fontSize: 15 }}>{label}</strong>
                <div style={{ color: T.sub, fontSize: 13, marginTop: 3 }}>{missed} of {answered} students who answered missed at least one question on this.</div></div>
              {practice && <button type="button" onClick={() => navigate("dashboard", { type: "roundsPractice", topic: practice })} style={{
                color: T.brand, background: T.card, border: `1px solid ${T.line}`, borderRadius: 8, padding: "8px 12px", minHeight: 44, fontWeight: 700, cursor: "pointer",
              }}>Open related practice consult</button>}
            </li>)}
          </ul>
        </> : <>
          <p style={{ color: T.sub, fontSize: 14, lineHeight: 1.5, margin: "0 0 8px" }}>
            Not enough recent answers to identify a shared gap. Topics appear when at least two active students miss the same concept.
          </p>
          <button type="button" onClick={() => navigate("dashboard", { type: "roundsPractice", topic: "AKI" })} style={{
            color: T.brand, background: T.card, border: `1px solid ${T.line}`, borderRadius: 8, padding: "8px 12px", minHeight: 44, fontWeight: 700, cursor: "pointer",
          }}>Try the AKI practice consult</button>
        </>}
      </section>}

      <FeedbackSection
        rotationCode={rotationCode}
        studentFeedback={studentFeedback}
        studentFeedbackLoaded={studentFeedbackLoaded}
        studentFeedbackLoading={studentFeedbackLoading}
        onLoadStudentFeedback={onLoadStudentFeedback}
        onDismissStudentFeedback={onDismissStudentFeedback}
      />
      {activeStudents.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, padding: "20px 0", borderTop: `1px solid ${T.line}`, marginBottom: 18 }}>
          <TypeBlock
            eyebrow="Teaching signals"
            leadWord={teachingFocus ? "Teach next:" : "Assessment detail still"}
            italicWord={teachingFocus ? teachingFocus.label : "building"}
            helper={teachingSignals.detailedAssessments > 0
              ? `${teachingSignals.detailedAssessments}/${activeStudents.length} active students have topic-band assessment detail.`
              : "Detailed insight appears once students complete pre/post assessments in-app."}
          />
          <TypeBlock
            eyebrow="Competency needs"
            leadWord={competencyFocus ? "Reinforce" : "Waiting on student"}
            italicWord={competencyFocus ? competencyFocus.label : "activity"}
            helper={competencyFocus
              ? `${competencyFocus.label} surfaces most often as the domain where students are not yet proficient.`
              : "Domains where students are not yet proficient appear here once activity accrues."}
          />
        </div>
      )}

      {exposureGap && activeStudents.length > 0 && (() => {
        const coveredTopics = [
          ...exposureGap.seeingButNotStudying,
          ...exposureGap.studyingButNotSeeing,
          ...exposureGap.aligned,
        ].sort((a, b) => a.label.localeCompare(b.label));
        const coveredLower = new Set(coveredTopics.map(t => t.label.toLowerCase()));
        const uncoveredTopics = TOPICS.filter(t => !coveredLower.has(t.toLowerCase()));

        return (
          <Section eyebrow="Topic coverage" title="What the cohort has seen.">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, padding: "16px 0", borderTop: `1px solid ${T.line}` }}>
              <div>
                <div style={{ fontFamily: T.mono, fontSize: 11, fontWeight: 700, color: T.success, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.6, display: "flex", alignItems: "center", gap: 6 }}>
                  <Icon as={Check} size={13} color={T.success} />
                  <span>Covered ({coveredTopics.length})</span>
                </div>
                {coveredTopics.length === 0 ? (
                  <div style={{ fontSize: 13, color: T.muted, fontStyle: "italic" }}>Nothing yet — students haven't logged study or patients.</div>
                ) : (
                  <div style={{ display: "grid", gap: 6 }}>
                    {coveredTopics.map(t => (
                      <div key={t.label} style={{ fontSize: 13, lineHeight: 1.5 }}>
                        <span style={{ fontWeight: 700, color: T.ink }}>{t.label}</span>
                        {t.studyLearners.length > 0 && (
                          <span style={{ color: T.sub }}> · <span style={{ color: T.warning, fontWeight: 600 }}>studied:</span> {t.studyLearners.join(", ")}</span>
                        )}
                        {t.serviceLearners.length > 0 && (
                          <span style={{ color: T.sub }}> · <span style={{ color: T.danger, fontWeight: 600 }}>service:</span> {t.serviceLearners.join(", ")}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <div style={{ fontFamily: T.mono, fontSize: 11, fontWeight: 700, color: T.danger, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.6 }}>
                  ○ Not yet covered ({uncoveredTopics.length})
                </div>
                {uncoveredTopics.length === 0 ? (
                  <div style={{ fontSize: 13, color: T.muted, fontStyle: "italic" }}>Everything is covered — nice.</div>
                ) : (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {uncoveredTopics.map(topic => (
                      <span key={topic} style={{ fontSize: 12, fontFamily: T.mono, color: T.sub, letterSpacing: 0.4, padding: "2px 0" }}>
                        {topic.toUpperCase()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Section>
        );
      })()}

      {(() => {
        const allActivity = activeStudents.flatMap(s => (s.activityLog || []).map(a => ({ ...a, studentName: s.name })));
        allActivity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        const recent = allActivity.slice(0, 15);
        if (recent.length === 0) return null;

        const formatTime = (ts: string) => {
          const d = new Date(ts);
          return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
        };
        return (
          <Section eyebrow="Recent activity" title="What students did.">
            <div style={{ borderTop: `1px solid ${T.line}` }}>
              {recent.map((a, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", alignItems: "baseline", gap: 16, padding: "10px 4px", borderBottom: i < recent.length - 1 ? `1px solid ${T.line}` : "none" }}>
                  <span style={{ fontFamily: T.mono, fontSize: 11, color: T.muted, letterSpacing: 0.6, textTransform: "uppercase" }}>
                    {a.type.toUpperCase().replace(/_/g, " ")}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <span style={{ fontSize: 14, color: T.ink, fontWeight: 600 }}>{a.studentName}</span>
                    <span style={{ fontSize: 14, color: T.sub }}> — {a.label}{a.detail ? ` — ${a.detail}` : ""}</span>
                  </div>
                  <span style={{ fontFamily: T.mono, fontSize: 11, color: T.muted, whiteSpace: "nowrap" }}>{formatTime(a.timestamp)}</span>
                </div>
              ))}
            </div>
          </Section>
        );
      })()}

      {activeStudents.length === 0 && (
        <div style={{ textAlign: "center", padding: 40, color: T.sub }}>
          <div style={{ marginBottom: 8 }}>
            <Icon as={GraduationCap} size={40} color={T.muted} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: T.ink }}>No students yet</div>
          <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>Students appear here after joining with your rotation code.</div>
        </div>
      )}
    </div>
  );
}
