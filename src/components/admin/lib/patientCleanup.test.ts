// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { applyPatientCleanup, buildPatientCleanup, backupDigest, backupText, patientCleanupBackupFilename } from "./patientCleanup";


const NOW = "2026-09-26T12:00:00.000Z";

const legacy = (id: number, initials: string) => ({
  id,
  initials,
  room: "4B",
  dx: "AKI",
  topics: ["AKI"],
  notes: "",
  date: "2026-07-01T10:00:00.000Z",
  status: "active",
  followUps: [],
  updatedAt: "2026-07-01T10:00:00.000Z",
});

const docs = () => [
  {
    studentId: "s1",
    name: "Student One",
    updatedAt: "2026-07-10T00:00:00.000Z",
    patients: [legacy(1, "J.S."), { id: 2, topics: ["CKD"], date: "2026-07-02", status: "active", followUps: [], updatedAt: "2026-07-02T00:00:00.000Z" }],
  },
  { studentId: "s2", name: "Student Two", patients: [{ id: 3, initials: "", topics: ["AKI"], date: "", status: "active", followUps: [] }] },
  { studentId: "s3", name: "No patients" },
];

describe("buildPatientCleanup", () => {
  it("plans writes only for students whose stored entries hold free text", () => {
    const cleanup = buildPatientCleanup("GS-26", docs(), NOW);
    expect(cleanup.totalEntries).toBe(1);
    expect(cleanup.plans.map(plan => plan.studentId)).toEqual(["s1"]);
    expect(cleanup.plans[0].expectedPatients).toBe(JSON.stringify(docs()[0].patients));
  });

  it("scrubs and restamps changed entries, leaving clean entries' stamps alone", () => {
    const [plan] = buildPatientCleanup("GS-26", docs(), NOW).plans;
    expect(plan.patients).toEqual([
      { id: 1, topics: ["AKI"], date: "2026-07-01T10:00:00.000Z", status: "active", followUps: [], updatedAt: NOW },
      { id: 2, topics: ["CKD"], date: "2026-07-02", status: "active", followUps: [], updatedAt: "2026-07-02T00:00:00.000Z" },
    ]);
  });

  it("backs up exactly the removed text, keyed by student and entry", () => {
    const { backup } = buildPatientCleanup("GS-26", docs(), NOW);
    expect(backup.rotationCode).toBe("GS-26");
    expect(backup.students).toEqual([
      { studentId: "s1", name: "Student One", entries: [{ patientId: 1, removed: { initials: "J.S.", room: "4B", dx: "AKI" } }] },
    ]);
  });

  it("finds nothing on a second run over its own output (idempotent)", () => {
    const first = buildPatientCleanup("GS-26", docs(), NOW);
    const cleanedDocs = docs().map(doc => {
      const plan = first.plans.find(p => p.studentId === doc.studentId);
      return plan ? { ...doc, patients: plan.patients } : doc;
    });
    expect(buildPatientCleanup("GS-26", cleanedDocs, NOW).totalEntries).toBe(0);
  });
});

describe("applyPatientCleanup", () => {
  const code = "GS-26";
  const next = "2026-09-26T12:05:00.000Z";
  const cleanup = buildPatientCleanup(code, docs(), NOW);
  async function receipt() {
    return { rotationCode: code, createdAt: NOW, digest: await backupDigest(backupText(cleanup.backup)) };
  }
  function fakeStore() {
    return {
      readCleanupRoster: vi.fn().mockResolvedValue(docs()),
      commitPatientCleanup: vi.fn().mockResolvedValue(undefined),
    };
  }

  it("checks the actual removed contents, even when an entry keeps its ID", async () => {
    const store = fakeStore();
    const changed = docs();
    changed[0].patients = [legacy(1, "Different")];
    store.readCleanupRoster.mockResolvedValue(changed);
    await expect(applyPatientCleanup(store, code, await receipt(), next)).rejects.toThrow("changed");
    expect(store.commitPatientCleanup).not.toHaveBeenCalled();
  });

  it("requires the same rotation and the saved file contents", async () => {
    const store = fakeStore();
    await expect(applyPatientCleanup(store, "OTHER", await receipt(), next)).rejects.toThrow("rotation");
    await expect(applyPatientCleanup(store, code, { ...await receipt(), digest: "different" }, next)).rejects.toThrow("changed");
    expect(store.commitPatientCleanup).not.toHaveBeenCalled();
  });

  it("confirms a fresh server read is clean before reporting success", async () => {
    const store = fakeStore();
    store.readCleanupRoster.mockResolvedValueOnce(docs()).mockResolvedValueOnce([
      { studentId: "s1", patients: cleanup.plans[0].patients },
    ]);
    expect(await applyPatientCleanup(store, code, await receipt(), next)).toBe(1);
    expect(store.commitPatientCleanup).toHaveBeenCalledWith(code, buildPatientCleanup(code, docs(), next).plans, next);
    expect(store.readCleanupRoster).toHaveBeenCalledTimes(2);
  });

  it("reports unverified instead of success if fresh data still contains details", async () => {
    await expect(applyPatientCleanup(fakeStore(), code, await receipt(), next)).rejects.toThrow("not verified");
  });

  it("stops when a transactional precondition changes and never queues cleanup", async () => {
    const store = fakeStore();
    store.commitPatientCleanup.mockRejectedValueOnce(new Error("stale plan"));
    await expect(applyPatientCleanup(store, code, await receipt(), next)).rejects.toThrow("stale");
    expect(store.commitPatientCleanup).toHaveBeenCalledTimes(1);
  });
});

describe("patientCleanupBackupFilename", () => {
  it("makes a safe, dated filename", () => {
    expect(patientCleanupBackupFilename("GS 26/x", NOW)).toBe("consult-log-backup-GS_26_x-2026-09-26.json");
  });
});
