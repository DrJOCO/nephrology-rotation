// One-time privacy cleanup for consult entries stored before the picklist
// redesign (D1 / WS-11b). The app already hides their free text on load; this
// removes it from Firestore. Playbook migration rules apply: the admin sees
// counts first, must download a backup of exactly what will be removed, and
// only then can apply. Idempotent — re-running finds nothing left to remove.
import { legacyPatientDetails, toDeidentifiedPatient } from "../../../utils/patient";
import type store from "../../../utils/store";
import type { Patient } from "../../../types";

export interface PatientCleanupStudentPlan {
  studentId: string;
  // Only the fresh plan, never React state or storage, holds this snapshot.
  expectedPatients: string;
  patients: Patient[];
  entryCount: number;
}

export interface PatientCleanupBackup {
  kind: "consult-log-free-text-backup";
  createdAt: string;
  rotationCode: string;
  note: string;
  students: Array<{
    studentId: string;
    name: string;
    entries: Array<{ patientId: unknown; removed: Record<string, unknown> }>;
  }>;
}

export interface PatientCleanup {
  plans: PatientCleanupStudentPlan[];
  backup: PatientCleanupBackup;
  totalEntries: number;
}

// `rawDocs` are student docs exactly as stored (store.readCleanupRoster),
// NOT the admin's normalized roster — normalization already hid the details.
export function buildPatientCleanup(rotationCode: string, rawDocs: Array<Record<string, unknown>>, nowIso: string): PatientCleanup {
  const plans: PatientCleanupStudentPlan[] = [];
  const backup: PatientCleanupBackup = {
    kind: "consult-log-free-text-backup",
    createdAt: nowIso,
    rotationCode,
    note: "Free-text consult details removed from this rotation. Contains patient-identifying text: store securely and delete once the cleanup is confirmed.",
    students: [],
  };
  let totalEntries = 0;

  for (const doc of rawDocs) {
    const studentId = typeof doc.studentId === "string" ? doc.studentId : "";
    if (!studentId || !Array.isArray(doc.patients)) continue;

    const entries: PatientCleanupBackup["students"][number]["entries"] = [];
    const patients: Patient[] = [];
    for (const raw of doc.patients) {
      const removed = legacyPatientDetails(raw);
      const kept = toDeidentifiedPatient(raw);
      if (removed) {
        entries.push({ patientId: kept?.id ?? null, removed });
      }
      // Restamp scrubbed entries so they beat any device's older copy under
      // the per-entry newest-wins merge (a tie keeps the remote copy).
      if (kept) patients.push(removed ? { ...kept, updatedAt: nowIso } : kept);
    }
    if (entries.length === 0) continue;

    totalEntries += entries.length;
    plans.push({
      studentId,
      expectedPatients: JSON.stringify(doc.patients),
      patients,
      entryCount: entries.length,
    });
    backup.students.push({ studentId, name: typeof doc.name === "string" ? doc.name : "", entries });
  }

  return { plans, backup, totalEntries };
}

// Only a SHA-256 digest, cohort and timestamp survive the download step.
// Re-selecting the file confirms it was saved; a click alone cannot do so.
export interface BackupReceipt {
  rotationCode: string;
  createdAt: string;
  digest: string;
}

export function backupText(backup: PatientCleanupBackup): string {
  return JSON.stringify(backup, null, 2);
}

export async function backupDigest(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

type CleanupStore = Pick<typeof store, "readCleanupRoster" | "commitPatientCleanup">;

export async function applyPatientCleanup(
  syncStore: CleanupStore,
  code: string,
  verified: BackupReceipt,
  nowIso: string,
): Promise<number> {
  if (code !== verified.rotationCode) throw new Error("Backup belongs to another rotation");
  const fresh = buildPatientCleanup(code, await syncStore.readCleanupRoster(code), nowIso);
  // Include the actual removed content, duplicate entries, and rotation, not
  // just IDs. Any disagreement requires a fresh backup and confirmation.
  const serialized = backupText({ ...fresh.backup, createdAt: verified.createdAt });
  if (!fresh.totalEntries || await backupDigest(serialized) !== verified.digest) {
    throw new Error("Consult details changed; refresh the backup");
  }
  await syncStore.commitPatientCleanup(code, fresh.plans, nowIso);
  const remaining = buildPatientCleanup(code, await syncStore.readCleanupRoster(code), nowIso);
  if (remaining.totalEntries) throw new Error("Cleanup not verified");
  return fresh.totalEntries;
}

export function patientCleanupBackupFilename(rotationCode: string, nowIso: string): string {
  const safeCode = rotationCode.replace(/[^A-Za-z0-9-]/g, "_");
  return `consult-log-backup-${safeCode}-${nowIso.slice(0, 10)}.json`;
}
