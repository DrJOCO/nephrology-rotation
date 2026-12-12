import type { LearnerRotation } from "./utils/learnerRotation";
import type { InpatientGuideTopic } from "./data/inpatientGuides";
// Shared type definitions for the Nephrology Rotation Education App

// A follow-up is only "seen again on this date" — no note, so nothing typed
// can identify the patient.
export interface FollowUp {
  id: number;
  date: string;
}

export type ConsultSetting = "ed" | "floor" | "stepdown" | "icu";
export type ConsultService = "medicine" | "critical-care" | "cardiology" | "surgery" | "oncology" | "transplant" | "ob" | "other";
export type HospitalDay = "0-1" | "2-3" | "4-7" | "8+";

// De-identified by construction (D1): every field is a picklist value, a date,
// or sync bookkeeping, so there is nowhere to type patient details. Stored
// entries from before the redesign also carried initials/room/dx/notes and
// follow-up notes; toDeidentifiedPatient drops those wherever stored data
// enters the app.
export interface Patient {
  id: string | number;
  topics: string[];
  topic?: string; // backwards compat: old patients had single topic
  setting?: ConsultSetting;
  service?: ConsultService;
  hospitalDay?: HospitalDay;
  date: string;
  status: "active" | "discharged";
  followUps: FollowUp[];
  // Per-entry edit stamp, maintained centrally by useStudentSync's save
  // effect; decides entry-vs-entry and entry-vs-removal conflicts on merge.
  // Absent on entries that predate per-item stamps.
  updatedAt?: string;
}

export interface QuizAnswer {
  qIdx: number;
  chosen: number;
  correct: boolean;
}

export interface QuizScore {
  correct: number;
  total: number;
  date: string;
  answers: QuizAnswer[];
  questionFingerprint?: string;
}

export type WeeklyScores = Record<string, QuizScore[]>;

export type SubView =
  | { type: "weeklyQuiz"; week: number }
  | { type: "reviewMissed"; week: number }
  | { type: "preQuiz" }
  | { type: "postQuiz" }
  | { type: "preResults" }
  | { type: "postResults" }
  | { type: "articles"; week: number }
  | { type: "trials"; week: number }
  | { type: "studySheets"; week: number; sheetId?: string }
  | { type: "cases"; week: number }
  | { type: "resources"; tab?: "podcasts" | "websites" | "guidelines" | "decks" | "tools"; week?: number }
  | { type: "abbreviations" }
  | { type: "faq" }
  | { type: "bookmarks" }
  | { type: "extraPractice" }
  | { type: "srReview" }
  | { type: "practiceQuiz" }
  | { type: "refDetail"; id: string }
  | { type: "trialLibrary"; searchTrial?: string }
  | { type: "browseByTopic" }
  | { type: "topicDetail"; topic: string; source?: "studySheets" | "articles" | "browseByTopic"; week?: number }
  | { type: "akiTool" }
  | { type: "hyponatremiaTool" }
  | { type: "gnTool" }
  | { type: "clinicGuide"; date: string; topic?: "CKD" | "DKD" | "Lupus Nephritis" | "Hypertension" | "Transplant" }
  | { type: "clinicGuideHistory" }
  | { type: "inpatientGuide"; topic: string }
  | { type: "writePractice"; topic?: string }
  | { type: "rotationGuide"; guideId: string }
  | { type: "guideDetail"; id: string }
  | null;

export type AdminSubView =
  | { type: "printCohort" }
  | { type: "roundsPractice"; topic?: InpatientGuideTopic }
  | { type: "studentDetail"; id: string }
  | { type: "reviewDuplicates" }
  | { type: "needsAttention" }
  | { type: "printStudent"; id: string }
  | { type: "exportPdf"; id: string }
  | { type: "editArticles"; week: number }
  | { type: "editCurriculum" }
  | { type: "editStudySheets" }
  | { type: "announcements" }
  | { type: "clinicGuides" }
  | null;

export interface Announcement {
  id: number;
  title: string;
  body: string;
  priority: "normal" | "important" | "urgent";
  date: string;
}

export interface SharedSettings {
  attendingName?: string;
  rotationStart?: string;
  email?: string;
  phone?: string;
  adminPin?: string;
  duration?: string;
  dates?: string;
  location?: string;
  archived?: boolean;
  archivedAt?: string;
}

export interface Gamification {
  points: number;
  achievements: string[];
  streaks: {
    currentDays: number;
    longestDays: number;
    lastActiveDate: string | null;
    activityLog?: string[];
  };
}

export interface ActivityLogEntry {
  type: string;
  label: string;
  detail: string;
  timestamp: string;
}

export interface ReflectionEntry {
  id: string;
  dayKey: string;
  submittedAt: string;
  saw: string;
  unclear: string;
  topics: string[];
  seededQuestionKeys: string[];
}

export interface SrItem {
  questionKey: string;
  easeFactor: number;
  interval: number;
  nextReviewDate: string;
  repetitions: number;
  lastReviewed: string;
  addedDate: string;
}

export type SrQueue = Record<string, SrItem>;

export interface CaseCompletion {
  score: number;
  total: number;
  date: string;
}

export interface ConsultTopicCompletion {
  topic: string;
  completedAt: string;
  sheetIds: string[];
  trialNames: string[];
}

export interface CompletedItems {
  articles: Record<string, boolean>;
  studySheets: Record<string, boolean>;
  cases: Record<string, CaseCompletion>;
  decks?: Record<string, boolean>;
  consultTopics?: Record<string, ConsultTopicCompletion>;
}

export interface Bookmarks {
  trials: string[];
  articles: string[];
  cases: string[];
  studySheets: string[];
}

export interface ClinicGuideRecord {
  id: string;
  date: string;
  topic: string;
  generatedAt: string;
  isOverride: boolean;
}

export interface FeedbackTag {
  tag: string;
  date: string;
  note?: string;
}

export interface AdminStudent {
  id: string | number;
  studentId: string;
  name: string;
  year?: string;
  email?: string;
  status: "active" | "completed";
  addedDate: string;
  startDate?: string; // legacy roster display only
  learnerRotation?: LearnerRotation | null;
  patients: Patient[];
  weeklyScores: WeeklyScores;
  preScore: QuizScore | null;
  postScore: QuizScore | null;
  gamification?: Gamification;
  srQueue: SrQueue;
  activityLog: ActivityLogEntry[];
  reflections?: ReflectionEntry[];
  completedItems?: CompletedItems;
  bookmarks?: Bookmarks;
  feedbackTags?: FeedbackTag[];
  lastSyncedAt?: string | null;
  // Consult entries whose STORED copy still holds pre-redesign free text
  // (hidden in the app via toDeidentifiedPatient). Computed on load for the
  // admin privacy-cleanup card; never written back.
  legacyPatientDetailCount?: number;
}

export interface TeamSnapshot {
  studentId: string;
  name: string;
  points: number;
  levelName: string;
  levelIcon: string;
  patientCount: number;
  activePatientCount: number;
  dischargedPatientCount: number;
  topicCounts: Record<string, number>;
  updatedAt: string;
}

export interface Trial {
  name: string;
  category: string;
  full_title: string;
  journal: string;
  year: number;
  url: string;
  takeaway: string;
  details: string;
  significance: string;
  topics?: string[];
}

// Chart data shapes
export interface LineChartPoint {
  label: string;
  value: number;
}

export interface HistogramBin {
  label: string;
  values: { value: number; color: string }[];
}

export interface FunnelStage {
  label: string;
  value: number;
  total: number;
  color?: string;
}

export interface BarChartItem {
  label: string;
  value: number;
  color?: string;
}

export interface QuizQuestion {
  q: string;
  choices: string[];
  answer: number;
  explanation: string;
  topic?: string;
  _srKey?: string;
  _key?: string;
}

// ─── Data source types (for search, QUICK_REFS, etc.) ─────────────

export interface Article {
  // Stable completion/bookmark key (see utils/articleKeys.ts). Optional
  // because rotation-published article lists may predate ids — consumers key
  // by getArticleKey(), which falls back to the URL for those entries.
  id?: string;
  title: string;
  journal: string;
  year: number;
  url: string;
  topic: string;
  type: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  scenario: string;
  questions: QuizQuestion[];
  topics?: string[];
}

export interface StudySheetSection {
  heading: string;
  items: string[];
}

export interface StudySheet {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  sections: StudySheetSection[];
  trialCallouts?: { trial: string; pearl: string }[];
  topics?: string[];
}

export interface Abbreviation {
  abbr: string;
  full: string;
}

// ─── QUICK_REFS discriminated union ───────────────────────────────

export interface CalcInput {
  key: string;
  label: string;
  placeholder: string;
}

export interface CalcResult {
  value: string;
  interpretation: string;
  caveat?: string;
}

interface QuickRefBase {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface QuickRefCalculator extends QuickRefBase {
  type: "calculator";
  inputs: CalcInput[];
  calculate: (v: Record<string, number>) => CalcResult | null;
}

export interface QuickRefReference extends QuickRefBase {
  type: "reference";
  content: { sections: { heading: string; items: string[] }[] };
}

export interface AtlasFinding {
  finding: string;
  appearance: string;
  significance: string;
  associations: string;
  clinicalPearl: string;
}

export interface QuickRefAtlas extends QuickRefBase {
  type: "atlas";
  imageLinks: { name: string; url: string }[];
  content: { sections: { heading: string; items: AtlasFinding[] }[] };
}

export type QuickRef = QuickRefCalculator | QuickRefReference | QuickRefAtlas;

// ─── Topic-based models ─────────────────────────────────────────

/** Result from the topic-based recommendation engine */
export interface TopicRecommendation {
  topic: string;
  studySheets: string[];
  decks: string[];
  articles: string[];
  cases: string[];
  quizWeeks: number[];
  reason: string;
  priority: number;
}

/** Topic exposure summary for a student (clinical + learning) */
export interface TopicExposure {
  topic: string;
  patientCount: number;
  lastSeen: string | null;
  contentCompleted: number;
  contentTotal: number;
}

/** Mapping from a topic to all associated content across weeks */
export interface TopicLinkedResource {
  group: "podcasts" | "websites" | "guidelines" | "tools";
  name: string;
  desc: string;
  url: string;
  tag: string;
}

export interface TopicContentIndex {
  studySheets: { week: number; id: string }[];
  decks: { week: number; id: string }[];
  articles: { week: number; url: string; id?: string }[];
  cases: { week: number; id: string }[];
  quizWeeks: number[];
  trials: string[];
  resources: TopicLinkedResource[];
}

// ─── Search data sources ──────────────────────────────────────────

export interface SearchDataSources {
  trials: Trial[];
  articlesByWeek: Record<number, Article[]>;
  cases: Record<number, ClinicalCase[]>;
  studySheets: Record<number, StudySheet[]>;
  abbreviations: Abbreviation[];
  quickRefs: QuickRef[];
  patients?: Patient[];
  teamSnapshots?: TeamSnapshot[];
}
