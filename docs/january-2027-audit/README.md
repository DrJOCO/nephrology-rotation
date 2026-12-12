# January 2027 rotation readiness

The goal is to make the existing rotation ready, not to add an exam. The baseline built-in question inventory is 224 items: 25 pre-rotation, 25 Mid-Rotation Check-In, 54 weekly quizzes, 60 reinforcement and 60 embedded questions across 17 cases. These audits use the review candidate tree `52b9eea75ad03c7e37fed966daa269043d3873eb`.

The candidate revises 159 question records (19 pre-rotation, 15 midpoint, 40 weekly, 42 reinforcement and 43 in cases). A comparison with the baseline confirms that all 224 existing item IDs, choice counts and keyed answer positions are retained. Where a previously keyed choice was wrong (e.g. the septic AKI vignette with no elevated BUN/Cr ratio), the corrected answer replaces the content of the keyed slot.

## Item-by-item evidence

- [Pre-rotation assessment and Mid-Rotation Check-In](assessment.md)
- [Weekly quizzes](weekly.md)
- [Spaced-repetition reinforcement](reinforcement.md)
- [Embedded case questions](cases.md)

These documents are audit notes, not standalone clinical protocols. They record issues on the baseline, including recommended improvements that might not appear in this patch; inspect the diff for actual edits. The item audit includes the stem, choices, key and explanation. Related guides, tables, tools and slides were cross-checked where a question or finding implicated them, not exhaustively revalidated. The [first cross-format clinical review](../clinical-evidence-review-2026-12.md) documents major guideline and trial updates. Faculty review is appropriate for institution-specific instructions and flagged context-sensitive decisions. No published draft is treated as a final recommendation.

## Before students receive invites

1. Confirm the actual January start dates, module pacing and expected MS3/MS4 learners. On staging, confirm two learners with different starts see their own module timing and midpoint while retaining access to browse other material.
2. Inspect the cohort's instructor-authored overrides. Keep intentional changes; reconcile them with the audited built-ins before release. This work did not read or alter actual students or cohort overrides. Do not create placeholder Students records as a workaround for start dates.
3. Test real verification-email arrival and re-entry on mobile using a controlled test address and a staging project isolated from production Auth and Firestore. Test the invite code, MS3/MS4 selection, admin correction, persistence, mid-rotation check-in and practice consult. The local emulator uses synthetic learners and cannot verify external email delivery. A hosting preview alone does not isolate the backend.
4. Review on a phone. Verify the exact commit and production configuration before release; save the prior release as a rollback target. Get approval for production deployment and verify afterward. Do not enable automated inactivity emails as part of the launch by default.
5. Schedule quiz content changes before learners start. A changed question set intentionally cannot resume a partial old attempt; existing completed scores are not rewritten.
