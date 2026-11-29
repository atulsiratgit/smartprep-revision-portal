export type AppView = 'login' | 'onboarding' | 'portal' | 'admin' | 'cbt';
export type UserRole = 'STUDENT' | 'PARENT' | 'ADMIN' | 'SELF';
export type StudyMode = 'LEARNING' | 'REVISION';
export type SubjectName = 'Physics' | 'Chemistry' | 'Mathematics';
export type MasteryStatus = 'STRONG' | 'WEAK' | 'IN_PROGRESS';

export interface SubtopicItem {
  name: string;
  status: MasteryStatus;
  pct: number;
}

export interface ChapterItem {
  id: string;
  subject: SubjectName;
  chapter: string;
  chapterMark: MasteryStatus;
  recommended: boolean;
  cwtCompleted: boolean;
  totalCatalogSubtopics: number;
  exams: string[];
  subtopics: SubtopicItem[];
}

export interface ExamMilestone {
  code: string;
  pct: number;
  label: string;
  date: string;
  done: boolean;
}

export interface ExamReadiness {
  readinessPct: number;
  milestones: ExamMilestone[];
}

export interface RecallPaper {
  id: string;
  title: string;
  source: string;
  complexityTag: string;
  exams: string[];
}

export interface CohortStudent {
  student_id: string;
  name: string;
  batch: string;
  tracks: string[];
  readiness: number;
  percentile: number;
  accuracy: number;
  discipline: number;
  rank_band: string;
}

export interface FlaggedQuestion {
  id: string;
  questionId: string;
  testId: string;
  reportedBy: string;
  note: string;
  timestamp: string;
}

export interface PaperReminder {
  id: string;
  studentId: string;
  summary: string;
  actionText: string;
  branchPrompt: string;
}

export type CbtQuestionType = 'MCQ_SINGLE' | 'NUMERICAL';
export type CbtQuestionStatus =
  | 'not-visited'
  | 'not-answered'
  | 'answered'
  | 'review'
  | 'ans-review';

export interface CbtOption {
  key: string;
  text: string;
}

export interface CbtQuestion {
  question_id: string;
  subject: SubjectName;
  type: CbtQuestionType;
  stem_html: string;
  svg_diagram?: string;
  options?: CbtOption[];
  correct_answer: string;
}

export interface CbtPaper {
  paper_meta: {
    test_id: string;
    track: string;
    level: string;
    title: string;
    duration_minutes: number;
  };
  questions: CbtQuestion[];
}

export interface PracticeQuestion {
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
