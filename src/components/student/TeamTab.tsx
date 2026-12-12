import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { T, labelChip } from "../../data/constants";
import store from "../../utils/store";
import { sortTopicCounts } from "../../utils/teamSnapshots";
import type { TeamSnapshot } from "../../types";

function getRankLabel(rank: number): string {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return `#${rank}`;
}

export default function TeamTab({ currentStudentId }: { currentStudentId: string }) {
  const rotationCode = store.getRotationCode();
  if (!rotationCode) {
    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <Users size={48} strokeWidth={1.5} color={T.muted} aria-hidden="true" style={{ marginBottom: 12 }} />
        <h2 style={{ fontFamily: T.serif, color: T.ink, fontSize: 20, margin: "0 0 8px" }}>Cohort</h2>
        <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.6 }}>
          Join a rotation to see which topics your cohort is learning about.
        </p>
      </div>
    );
  }

  // A different rotation or student starts with a fresh subscription and a closed leaderboard.
  return <CohortOverview key={JSON.stringify([rotationCode, currentStudentId])} currentStudentId={currentStudentId} />;
}

function CohortOverview({ currentStudentId }: { currentStudentId: string }) {
  const [teammates, setTeammates] = useState<TeamSnapshot[] | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    return store.onTeamSnapshotsChanged((snapshots) => {
      setTeammates((snapshots as TeamSnapshot[]).filter((snapshot) => snapshot.studentId));
    });
  }, []);

  if (teammates === null) {
    return <div style={{ padding: 40, textAlign: "center", color: T.muted, fontSize: 14 }}>Loading team data...</div>;
  }

  const totalActiveLogs = teammates.reduce((sum, student) => sum + student.activePatientCount, 0);
  const cohortTopicCounts = teammates.reduce<Record<string, number>>((acc, student) => {
    Object.entries(student.topicCounts || {}).forEach(([topic, count]) => {
      acc[topic] = (acc[topic] || 0) + count;
    });
    return acc;
  }, {});
  const topCohortTopics = sortTopicCounts(cohortTopicCounts, 5);
  const topicCount = Object.keys(cohortTopicCounts).length;

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ color: T.ink, fontSize: 18, margin: "0 0 4px", fontFamily: T.serif, fontWeight: 700 }}>Cohort</h2>
      <div style={{ color: T.muted, fontSize: 13, marginBottom: 16 }}>
        {teammates.length} student{teammates.length !== 1 ? "s" : ""} on this rotation
      </div>
      {teammates.length === 0 ? (
        <div style={{ background: T.card, borderRadius: 14, padding: 24, textAlign: "center", color: T.muted, border: `1px solid ${T.line}` }}>
          No cohort activity yet.
        </div>
      ) : (
        <>
          <div style={{ background: T.card, borderRadius: 12, padding: 14, marginTop: 16, border: `1px solid ${T.line}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.ink, marginBottom: 8, fontFamily: T.serif }}>Topics across the cohort</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: topCohortTopics.length > 0 ? 10 : 0 }}>
              <span style={{ fontSize: 13, color: T.infoDk, background: T.infoBg, padding: "4px 10px", borderRadius: 999, fontWeight: 600 }}>
                {totalActiveLogs} active consult log{totalActiveLogs === 1 ? "" : "s"}
              </span>
              <span style={{ fontSize: 13, color: T.success, background: T.successBg, padding: "4px 10px", borderRadius: 999, fontWeight: 600 }}>
                {topicCount} topic{topicCount === 1 ? "" : "s"} logged
              </span>
            </div>
            {topCohortTopics.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {topCohortTopics.map(({ topic, count }) => (
                  <span key={topic} style={labelChip}>
                    {topic}
                    <span style={{ color: T.muted, fontWeight: 700 }}>{` ×${count}`}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            aria-expanded={showLeaderboard}
            onClick={() => setShowLeaderboard(open => !open)}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 44, marginTop: 16, padding: "8px 0", border: "none", background: "none", color: T.ink, fontSize: 15, fontWeight: 700, cursor: "pointer", textAlign: "left" }}
          >
            Participation leaderboard
            <span aria-hidden="true">{showLeaderboard ? "▴" : "▾"}</span>
          </button>
          <p style={{ color: T.sub, fontSize: 13, lineHeight: 1.5, margin: "0 0 12px" }}>
            Points reflect activity, not grades or clinical skill.
          </p>
          {showLeaderboard && <ParticipationLeaderboard teammates={teammates} currentStudentId={currentStudentId} />}
        </>
      )}
    </div>
  );
}

function ParticipationLeaderboard({ teammates, currentStudentId }: { teammates: TeamSnapshot[]; currentStudentId: string }) {
  const [expandedStudent, setExpandedStudent] = useState<string | null>(null);
  const leaderboard = [...teammates].sort((a, b) => b.points - a.points || b.updatedAt.localeCompare(a.updatedAt) || a.name.localeCompare(b.name));
  const myRank = leaderboard.findIndex((student) => student.studentId === currentStudentId) + 1;

  return (
    <>
      <div style={{ color: T.sub, fontSize: 13, marginBottom: 12 }}>
        {myRank > 0 && <strong>You&apos;re ranked #{myRank}. </strong>}
        Points come from quizzes, study sheets, decks, cases, consult logs, and spaced repetition.
      </div>
      {leaderboard.map((student, index) => {
        const isMe = student.studentId === currentStudentId;
        const isExpanded = expandedStudent === student.studentId;
        const topTopics = sortTopicCounts(student.topicCounts || {}, 4);
        const rank = index + 1;

        return (
          <div
            key={student.studentId}
            style={{
              background: T.card,
              borderRadius: 12,
              padding: 12,
              marginBottom: 10,
              border: isMe ? `2px solid ${T.brand}` : rank <= 3 ? `1px solid ${T.warning}` : `1px solid ${T.line}`,
            }}
          >
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => setExpandedStudent(isExpanded ? null : student.studentId)}
              style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <div style={{ width: 36, height: 36, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: rank <= 3 ? 22 : 14, fontWeight: 700, color: T.ink, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                  {getRankLabel(rank)}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: T.ink, overflowWrap: "anywhere" }}>
                    {student.name || "Unknown"}{isMe ? " (You)" : ""}
                  </div>
                  <div style={{ fontSize: 13, color: T.muted, marginTop: 2 }}>
                    {student.levelIcon} {student.levelName} • {student.activePatientCount} active • {student.patientCount} total log{student.patientCount === 1 ? "" : "s"}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: T.ink, fontFamily: T.mono }}>{student.points}</div>
                  <div style={{ fontSize: 12, color: T.muted }}>points</div>
                </div>
                <span aria-hidden="true" style={{ fontSize: 16, color: T.muted, transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
              </div>
            </button>

            {isExpanded && (
              <div style={{ marginTop: 12 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: topTopics.length > 0 ? 10 : 0 }}>
                  <span style={{ fontSize: 13, color: T.infoDk, background: T.infoBg, padding: "4px 10px", borderRadius: 999, fontWeight: 600 }}>
                    {student.activePatientCount} active log{student.activePatientCount === 1 ? "" : "s"}
                  </span>
                  <span style={{ fontSize: 13, color: T.success, background: T.successBg, padding: "4px 10px", borderRadius: 999, fontWeight: 600 }}>
                    {student.dischargedPatientCount} discharged
                  </span>
                  <span style={{ fontSize: 13, color: T.ink, background: T.surface2, padding: "4px 10px", borderRadius: 999, fontWeight: 600 }}>
                    Updated {new Date(student.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                {topTopics.length === 0 ? (
                  <div style={{ textAlign: "center", color: T.muted, fontSize: 13, padding: 10 }}>No topics logged yet</div>
                ) : (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {topTopics.map(({ topic, count }) => (
                      <span key={topic} style={labelChip}>
                        {topic}
                        <span style={{ color: T.muted, fontWeight: 700 }}>{` ×${count}`}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
