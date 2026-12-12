import { useState } from "react";
import { T } from "../../data/constants";
import store from "../../utils/store";
import type { AdminStudent } from "../../types";
import type { AdminConfirmOptions, AdminToastTone } from "./shared";
import { Button } from "./ui/Button";
import {
  applyPatientCleanup,
  buildPatientCleanup,
  backupText,
  backupDigest,
  patientCleanupBackupFilename,
  type BackupReceipt,
} from "./lib/patientCleanup";

function downloadJson(filename: string, data: string): void {
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// Data-health card for the D1 privacy cleanup. Three deliberate steps: download
// a backup, verify the saved copy locally, then remove the old details. Shown only while
// the connected rotation still stores pre-redesign free text.
export function PatientCleanupCard({ rotationCode, students, requestConfirm, showToast }: {
  rotationCode: string;
  students: AdminStudent[];
  requestConfirm: (options: AdminConfirmOptions) => Promise<boolean>;
  showToast: (message: string, tone?: AdminToastTone) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<BackupReceipt | null>(null);
  const [verified, setVerified] = useState(false);

  const affected = students.filter(student => (student.legacyPatientDetailCount || 0) > 0);
  const entryTotal = affected.reduce((sum, student) => sum + (student.legacyPatientDetailCount || 0), 0);
  if (!rotationCode || affected.length === 0) return null;

  const readCleanup = async () => {
    const rawDocs = await store.readCleanupRoster(rotationCode);
    return buildPatientCleanup(rotationCode, rawDocs, new Date().toISOString());
  };

  const downloadBackup = async () => {
    setBusy(true);
    setReceipt(null);
    setVerified(false);
    try {
      const cleanup = await readCleanup();
      if (cleanup.totalEntries === 0) {
        showToast("Couldn't read the stored consult entries. Check your connection and try again.", "error");
        return;
      }
      const text = backupText(cleanup.backup);
      const digest = await backupDigest(text);
      downloadJson(patientCleanupBackupFilename(rotationCode, cleanup.backup.createdAt), text);
      setReceipt({ rotationCode, createdAt: cleanup.backup.createdAt, digest });
      showToast("Select the downloaded file to verify your backup locally.", "info");
    } catch (error) {
      console.warn("Consult cleanup backup failed:", error);
      showToast("The backup could not be created. Nothing was changed.", "error");
    } finally {
      setBusy(false);
    }
  };

  const verifyFile = async (file: File) => {
    setBusy(true);
    setVerified(false);
    try {
      if (!receipt || receipt.rotationCode !== rotationCode || await backupDigest(await file.text()) !== receipt.digest) {
        showToast("That file does not match this backup. Select the file you just saved.", "error");
        return;
      }
      setVerified(true);
      showToast("Backup verified on this device.", "success");
    } catch {
      showToast("Could not verify the file. Nothing was changed.", "error");
    } finally {
      setBusy(false);
    }
  };

  const removeDetails = async () => {
    if (!verified || !receipt || receipt.rotationCode !== rotationCode) return;
    const confirmed = await requestConfirm({
      title: "Remove old consult details?",
      message: `This permanently deletes initials, room numbers, diagnoses, and notes from ${entryTotal} stored consult entr${entryTotal === 1 ? "y" : "ies"} in ${rotationCode}. Topics, dates, and status are kept. Your downloaded backup is the only copy of the removed text.`,
      confirmLabel: "Remove details",
      tone: "danger",
      requireText: rotationCode,
      requireTextLabel: "Type the rotation code to confirm",
    });
    if (!confirmed) return;

    setBusy(true);
    try {
      const count = await applyPatientCleanup(store, rotationCode, receipt, new Date().toISOString());
      showToast(`Verified removal of old details from ${count} consult entr${count === 1 ? "y" : "ies"}.`, "success");
    } catch {
      showToast("Cleanup could not be verified. Keep your backup, refresh Students, and download a new backup if needed.", "error");
    } finally {
      setVerified(false);
      setReceipt(null);
      setBusy(false);
    }
  };

  return (
    <div style={{ background: T.warningBg, border: `1px solid ${T.warning}55`, borderRadius: 14, padding: 14, marginBottom: 16 }}>
      <div style={{ color: T.warning, fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.4 }}>Privacy cleanup</div>
      <div style={{ color: T.ink, fontSize: 15, fontWeight: 800, marginTop: 3 }}>
        {entryTotal} consult entr{entryTotal === 1 ? "y" : "ies"} from {affected.length} student{affected.length === 1 ? "" : "s"} still store old free-text details
      </div>
      <div style={{ color: T.sub, fontSize: 13, lineHeight: 1.5, marginTop: 3 }}>
        The consult log is picklist-only now, and the app already hides initials, room numbers, diagnoses, and notes. They are still saved in the database until you remove them here.
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
        <Button onClick={downloadBackup} disabled={busy}>1. Download backup</Button>
        {receipt?.rotationCode === rotationCode && (
          <label>2. Verify saved backup
            <input type="file" accept=".json" disabled={busy} onChange={event => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = "";
              if (file) void verifyFile(file);
            }} />
          </label>
        )}
        <Button variant="primary" onClick={removeDetails} disabled={busy || !verified || receipt?.rotationCode !== rotationCode}>3. Remove old details</Button>
      </div>
      <div style={{ color: T.muted, fontSize: 12, lineHeight: 1.5, marginTop: 8 }}>
        The backup contains sensitive plain text. Save only to approved encrypted storage, never a shared device. Delete it after verification per your retention policy.
      </div>
    </div>
  );
}
