// Maintains two aggregate fields ON the rotation doc:
//   studentCount            — number of docs in rotations/{code}/students
//   lastStudentActivityAt   — ISO timestamp of the most recent student write
//
// Client reads (store.listRotations) use studentCount to avoid an N+1
// getDocs-per-rotation fan-out. The field is written ONLY by this trigger.
//
// Security rules note: the client update rule for the rotation doc restricts
// admins to a fixed key allowlist that does NOT include studentCount /
// lastStudentActivityAt. That is fine and intentional — the Admin SDK bypasses
// security rules entirely, so no rules change is needed for this to write.
// (A client CANNOT forge these fields, which is the point.)
import { onDocumentWritten } from "firebase-functions/v2/firestore";
import { logger } from "firebase-functions/v2";
import type { Firestore } from "firebase-admin/firestore";
import { db } from "./admin.js";

// The +1 / -1 / 0 delta from an existence transition. Exported for direct test.
export function studentCountDelta(existedBefore: boolean, existsAfter: boolean): number {
  if (!existedBefore && existsAfter) return 1;
  if (existedBefore && !existsAfter) return -1;
  return 0;
}

// Firestore can deliver creates/deletes twice or in either order. For a
// small rotation, recount membership on those transitions (and first seed)
// rather than applying a non-idempotent delta. Routine progress updates keep
// the constant-cost path. The activity clock must not regress on replay.
export async function applyStudentAggregate(
  firestore: Firestore,
  code: string,
  delta: number,
  nowIso: string,
): Promise<void> {
  const rotationRef = firestore.collection("rotations").doc(code);
  await firestore.runTransaction(async (tx) => {
    const rotationSnap = await tx.get(rotationRef);
    // Rotation doc gone (e.g. a student delete racing the rotation delete):
    // nothing to aggregate onto, and onRotationDeleted sweeps the rest.
    if (!rotationSnap.exists) return;

    const prev = rotationSnap.get("studentCount");
    const next = delta === 0 && typeof prev === "number" && prev >= 0
      ? prev
      : (await tx.get(rotationRef.collection("students"))).size;

    const last = rotationSnap.get("lastStudentActivityAt");
    const activity = typeof last === "string" && Date.parse(last) > Date.parse(nowIso) ? last : nowIso;
    if (prev === next && last === activity) return;

    tx.update(rotationRef, {
      studentCount: next,
      lastStudentActivityAt: activity,
    });
  });
}

export const onStudentWrite = onDocumentWritten(
  "rotations/{code}/students/{id}",
  async (event) => {
    const code = event.params.code;
    const delta = studentCountDelta(
      event.data?.before.exists ?? false,
      event.data?.after.exists ?? false,
    );
    try {
      await applyStudentAggregate(db, code, delta, new Date(event.time).toISOString());
    } catch (err) {
      logger.error("onStudentWrite aggregate update failed", { code, err });
    }
  },
);
