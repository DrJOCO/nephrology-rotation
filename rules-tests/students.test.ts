// Invariants for rotations/{code}/students/{studentId} — see firestore.rules
// match /students/{studentId} plus hasValidStudentName / hasNoLegacyStudentLoginPin.
import { afterAll, beforeAll, beforeEach, describe, it } from "vitest";
import { assertFails, assertSucceeds, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { deleteDoc, doc, getDoc, getDocs, setDoc, collection } from "firebase/firestore";
import { makeTestEnv, minimalRotation, minimalStudentDoc } from "./helpers";

const ROTATION = "GS-26";
const STUDENT_A = "student-a-uid";
const STUDENT_B = "student-b-uid";
const ADMIN = "owner-uid-1";

let testEnv: RulesTestEnvironment;

beforeAll(async () => {
  testEnv = await makeTestEnv();
});

afterAll(async () => {
  await testEnv.cleanup();
});

beforeEach(async () => {
  await testEnv.clearFirestore();
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    // isAdmin() requires an /admins/{uid} doc — every "rotation admin" actor
    // in this file needs one, independent of rotation ownerUid/adminUids.
    await setDoc(doc(db, "admins", ADMIN), { email: "owner@example.com" });
    await setDoc(doc(db, "rotations", ROTATION), minimalRotation({ ownerUid: ADMIN, adminUids: [ADMIN] }));
    await setDoc(doc(db, "rotationCodes", ROTATION), { rotationCode: ROTATION, ownerUid: ADMIN });
  });
});

describe("students: get/update own doc only", () => {
  it("a student can create their own doc", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertSucceeds(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc())
    );
  });

  it("a student can get their own doc", async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc());
    });
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertSucceeds(getDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A)));
  });

  it("a student cannot get another student's doc", async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "students", STUDENT_B), minimalStudentDoc());
    });
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(getDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_B)));
  });

  it("a student cannot write another student's doc", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_B), minimalStudentDoc())
    );
  });

  it("a student cannot list the students collection", async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc());
    });
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(getDocs(collection(alice.firestore(), "rotations", ROTATION, "students")));
  });

  it("a rotation admin can list the students collection", async () => {
    const admin = testEnv.authenticatedContext(ADMIN);
    await assertSucceeds(getDocs(collection(admin.firestore(), "rotations", ROTATION, "students")));
  });

  it("an unauthenticated user cannot create a student doc", async () => {
    const anon = testEnv.unauthenticatedContext();
    await assertFails(
      setDoc(doc(anon.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc())
    );
  });
});

describe("students: create/update validation", () => {
  it("rejects create with an empty name", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc(""))
    );
  });

  it("rejects create with a name over 50 chars", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(
        doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A),
        minimalStudentDoc("x".repeat(51))
      )
    );
  });

  it("rejects create carrying a loginPin key", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A), {
        ...minimalStudentDoc(),
        loginPin: "1234",
      })
    );
  });

  it("rejects update carrying a loginPin key", async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc());
    });
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A), {
        ...minimalStudentDoc(),
        loginPin: "1234",
      })
    );
  });

  it("rejects create when no rotationCodes doc exists for the code", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", "NO-SUCH-CODE", "students", STUDENT_A), minimalStudentDoc())
    );
  });

  it("a rotation admin can create a student doc on the student's behalf", async () => {
    const admin = testEnv.authenticatedContext(ADMIN);
    await assertSucceeds(
      setDoc(doc(admin.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc())
    );
  });
});

describe("students: tombstoned student create/update denied", () => {
  beforeEach(async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc());
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "studentTombstones", STUDENT_A), {
        removedAt: "2026-07-05T12:00:00.000Z",
      });
    });
  });

  it("denies student create once tombstoned", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc())
    );
  });

  it("denies student update once tombstoned", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(
      setDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc("New Name"))
    );
  });

  it("denies admin create/update of a tombstoned student too (rule has no admin bypass)", async () => {
    const admin = testEnv.authenticatedContext(ADMIN);
    await assertFails(
      setDoc(doc(admin.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc())
    );
  });
});

describe("students: delete is admin-only", () => {
  beforeEach(async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "rotations", ROTATION, "students", STUDENT_A), minimalStudentDoc());
    });
  });

  it("a student cannot delete their own doc", async () => {
    const alice = testEnv.authenticatedContext(STUDENT_A);
    await assertFails(deleteDoc(doc(alice.firestore(), "rotations", ROTATION, "students", STUDENT_A)));
  });

  it("a rotation admin can delete a student doc", async () => {
    const admin = testEnv.authenticatedContext(ADMIN);
    await assertSucceeds(deleteDoc(doc(admin.firestore(), "rotations", ROTATION, "students", STUDENT_A)));
  });
});

describe("learner rotation dates", () => {
  it("permits own enrollment with a valid date, rejects changes by learners, permits a targeted admin correction and clearing", async () => {
    const dates = { start: "2027-01-07", weeks: 2 };
    const student = doc(testEnv.authenticatedContext(STUDENT_A).firestore(), "rotations", ROTATION, "students", STUDENT_A);
    const admin = doc(testEnv.authenticatedContext(ADMIN).firestore(), "rotations", ROTATION, "students", STUDENT_A);
    await assertSucceeds(setDoc(student, { ...minimalStudentDoc(), learnerRotation: dates }));
    await assertFails(setDoc(student, { learnerRotation: { start: "2027-01-14", weeks: 1 } }, { merge: true }));
    await assertFails(setDoc(student, { learnerRotation: null }, { merge: true }));
    await assertSucceeds(setDoc(student, { year: "MS4" }, { merge: true }));
    await assertSucceeds(setDoc(admin, { learnerRotation: { start: "2027-01-14", weeks: 1 } }, { merge: true }));
    await assertFails(setDoc(admin, { learnerRotation: { start: "2027-13-04", weeks: -1 } }, { merge: true }));
    await assertSucceeds(setDoc(admin, { learnerRotation: null }, { merge: true }));
  });

  it("rejects malformed dates and unexpected descriptive fields", async () => {
    const student = doc(testEnv.authenticatedContext(STUDENT_B).firestore(), "rotations", ROTATION, "students", STUDENT_B);
    await assertFails(setDoc(student, { ...minimalStudentDoc(), learnerRotation: { start: "2027-01-07", weeks: 2, notes: "example" } }));
    await assertFails(setDoc(student, { ...minimalStudentDoc(), learnerRotation: { start: "2027-01-07", weeks: 5 } }));
  });
});
