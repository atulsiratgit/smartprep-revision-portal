import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Layers,
  Plus,
  Zap,
} from 'lucide-react';
import {
  classifyChapter,
  EXAM_MILESTONE_DATA,
  getChapterAvgPct,
} from '../data/mockData';
import {
  ChapterItem,
  RecallPaper,
  StudyMode,
  SubjectName,
  UserRole,
} from '../types';

interface PortalDashboardViewProps {
  studentName: string;
  studentId: string;
  studentClass: string;
  activeRole: UserRole;
  studyMode: StudyMode;
  onChangeStudyMode: (mode: StudyMode) => void;
  selectedExams: string[];
  activeExam: string;
  onSelectExam: (exam: string) => void;
  syllabus: ChapterItem[];
  recallPapers: RecallPaper[];
  onMarkSubtopicStrong: (chapterId: string, subIndex: number) => void;
  onSetSubtopicWeak: (chapterId: string, subIndex: number) => void;
  onCompleteCwt: (chapterId: string) => void;
  onOpenPractice: (chapter: ChapterItem, subIndex: number) => void;
  onOpenChapterModal: (chapter: ChapterItem) => void;
  onOpenRecallRequest: () => void;
  onLaunchCbtPaper: (paper?: RecallPaper) => void;
}

const SUBJECTS: SubjectName[] = ['Physics', 'Chemistry', 'Mathematics'];

const SUBJECT_ACCENT: Record<SubjectName, string> = {
  Physics: 'bg-blue-600 dark:bg-blue-400',
  Chemistry: 'bg-emerald-600 dark:bg-emerald-400',
  Mathematics: 'bg-zinc-700 dark:bg-zinc-400',
};

export const PortalDashboardView: React.FC<PortalDashboardViewProps> = ({
  studentName,
  studentId,
  studentClass,
  activeRole,
  studyMode,
  onChangeStudyMode,
  selectedExams,
  activeExam,
  onSelectExam,
  syllabus,
  recallPapers,
  onMarkSubtopicStrong,
  onSetSubtopicWeak,
  onCompleteCwt,
  onOpenPractice,
  onOpenChapterModal,
  onOpenRecallRequest,
  onLaunchCbtPaper,
}) => {
  const [examBarExpanded, setExamBarExpanded] = useState(false);
  const [cwtListExpanded, setCwtListExpanded] = useState(false);
  const [cwtRotationStep, setCwtRotationStep] = useState(0);
  const [vanishingKey, setVanishingKey] = useState<string | null>(null);

  const showParentPanel = activeRole === 'PARENT' || activeRole === 'SELF';
  const examsToShow = selectedExams.length ? selectedExams : ['JEE Main', 'JEE Advanced'];
  const milestoneInfo = EXAM_MILESTONE_DATA[activeExam] || EXAM_MILESTONE_DATA['JEE Main'];
  const nextMilestone =
    milestoneInfo.milestones.find((m) => !m.done) ||
    milestoneInfo.milestones[milestoneInfo.milestones.length - 1];

  const cwtGroups = SUBJECTS.map((subj) => ({
    subject: subj,
    items: syllabus.filter(
      (c) => c.subject === subj && classifyChapter(c) === 'FULLY_STRONG' && !c.cwtCompleted
    ),
  })).filter((g) => g.items.length > 0);

  const activeCwtGroup = cwtGroups.length
    ? cwtGroups[cwtRotationStep % cwtGroups.length]
    : null;

  const learningChapters = syllabus
    .filter((c) => {
      const cls = classifyChapter(c);
      return cls === 'WEAK' || cls === 'PARTIAL';
    })
    .map((c) => ({
      ...c,
      unmasteredCount: c.subtopics.filter((s) => s.status !== 'STRONG').length,
    }))
    .sort((a, b) => {
      if (a.recommended !== b.recommended) return a.recommended ? -1 : 1;
      return a.unmasteredCount - b.unmasteredCount;
    });

  const revisionChapters = syllabus.filter((c) => {
    const cls = classifyChapter(c);
    return cls === 'FULLY_STRONG' || cls === 'PARTIAL';
  });

  const handleQuickMarkStrong = (chId: string, subIdx: number) => {
    const key = `${chId}-${subIdx}`;
    setVanishingKey(key);
    setTimeout(() => {
      onMarkSubtopicStrong(chId, subIdx);
      setVanishingKey(null);
    }, 160);
  };

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-10 py-10 space-y-8 animate-view-enter">
      {/* Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-zinc-200/70 dark:border-zinc-800/80">
        <div>
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {activeRole === 'PARENT' ? 'Parent Oversight Portal' : 'Student Workspace'} ·{' '}
            <span className="font-mono text-zinc-700 dark:text-zinc-300">{studentId}</span> ·{' '}
            {studentClass}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mt-1">
            {studentName}
          </h1>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 ring-1 ring-zinc-950/[0.04] dark:ring-white/[0.08]">
          <button
            type="button"
            onClick={() => onChangeStudyMode('LEARNING')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
              studyMode === 'LEARNING'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Learning Mode</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeStudyMode('REVISION')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
              studyMode === 'REVISION'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Revision Mode</span>
          </button>
        </div>
      </div>

      {/* Parent / Self-Managed Oversight Strip */}
      {showParentPanel && (
        <section
          aria-label="Account Oversight"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="surface-card p-6">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-zinc-500 dark:text-zinc-400">
                Fee &amp; Billing Status
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Paid · Cleared
              </span>
            </div>
            <p className="font-display font-bold text-base text-zinc-900 dark:text-white">
              Term 2 Tuition &amp; CBT Series
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
              Next due date:{' '}
              <span className="font-medium text-zinc-800 dark:text-zinc-200 tabular-nums">
                15 Jan 2027
              </span>
            </p>
          </div>

          <div className="surface-card p-6">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
              Mentor Note for Parent
            </p>
            <p className="font-display font-bold text-base text-zinc-900 dark:text-white">
              Weekly Academic Advisory
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
              Strong command in Electrostatics &amp; Electrochemistry. Prioritize Thermodynamics and Definite Integration.
            </p>
          </div>

          <div className="surface-card p-6">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
              Cohort Positioning
            </p>
            <p className="font-display font-bold text-base text-zinc-900 dark:text-white">
              Batch Percentile &amp; Projected Band
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 tabular-nums leading-relaxed">
              Standing:{' '}
              <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                94.2 %ile
              </span>{' '}
              · Band:{' '}
              <span className="font-mono font-semibold text-zinc-900 dark:text-white">
                98.0 – 99.2 %ile
              </span>
            </p>
          </div>
        </section>
      )}

      {/* 1. Exam Target Selector & Expandable Milestone Pipeline */}
      <section className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {examsToShow.map((ex) => {
              const active = activeExam === ex;
              return (
                <button
                  key={ex}
                  type="button"
                  onClick={() => onSelectExam(ex)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-2xs'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-700'
                  }`}
                >
                  {ex}
                </button>
              );
            })}
          </div>

          <div className="flex-1 min-w-[260px] flex items-center gap-3.5">
            <div className="px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 ring-1 ring-zinc-950/[0.04] dark:ring-white/[0.06] shrink-0">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mr-2">Readiness</span>
              <span className="font-mono font-bold text-sm text-zinc-900 dark:text-white tabular-nums">
                {milestoneInfo.readinessPct}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => setExamBarExpanded((prev) => !prev)}
              className="flex-1 text-left rounded-xl bg-zinc-50/80 dark:bg-zinc-800/40 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 ring-1 ring-zinc-950/[0.04] dark:ring-white/[0.06] p-1.5 transition-colors"
            >
              {!examBarExpanded ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 flex items-center gap-1.5 h-6">
                    {milestoneInfo.milestones.map((m) => (
                      <div
                        key={m.code}
                        className={`h-full flex-1 rounded-lg flex items-center justify-center text-[11px] font-mono font-semibold tabular-nums ${
                          m.done
                            ? 'bg-emerald-600 text-white'
                            : m.code === nextMilestone.code
                            ? 'bg-blue-600 text-white'
                            : 'bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 ring-1 ring-zinc-200/80 dark:ring-zinc-700'
                        }`}
                      >
                        {m.code} {m.done ? '✓' : `${m.pct}%`}
                      </div>
                    ))}
                  </div>
                  <span className="hidden lg:inline text-xs font-medium text-blue-600 dark:text-blue-400 px-2 whitespace-nowrap tabular-nums">
                    Next: {nextMilestone.code} ({nextMilestone.pct}%)
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2 p-1.5">
                  {milestoneInfo.milestones.map((m, idx) => (
                    <React.Fragment key={m.code}>
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-medium tabular-nums ${
                          m.done
                            ? 'bg-emerald-600 text-white'
                            : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 ring-1 ring-blue-200 dark:ring-blue-800'
                        }`}
                      >
                        {m.code}: {m.label} ({m.pct}%) · {m.date} {m.done ? '✓' : ''}
                      </span>
                      {idx < milestoneInfo.milestones.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-zinc-400" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => setExamBarExpanded((prev) => !prev)}
              aria-label={examBarExpanded ? 'Collapse milestone stages' : 'Expand milestone stages'}
              className="w-9 h-9 rounded-xl bg-zinc-100/80 dark:bg-zinc-800 hover:bg-zinc-200/80 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 flex items-center justify-center shrink-0 transition-colors"
            >
              {examBarExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Subject-Wise Strength Overview */}
      <section className="surface-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-zinc-900 dark:text-white">
              Subject-Wise Strength Overview
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Distribution of chapter mastery across core subjects
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" />
              <span>Fully Strong</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-600 inline-block" />
              <span>Partially Strong</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-400 inline-block" />
              <span>Weak</span>
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {SUBJECTS.map((subj) => {
            const list = syllabus.filter((c) => c.subject === subj);
            const total = list.length || 1;
            const strongCnt = list.filter((c) => classifyChapter(c) === 'FULLY_STRONG').length;
            const partialCnt = list.filter((c) => classifyChapter(c) === 'PARTIAL').length;
            const strongPct = Math.round((strongCnt / total) * 100);
            const partialPct = Math.round((partialCnt / total) * 100);
            const weakPct = Math.max(0, 100 - strongPct - partialPct);

            return (
              <div key={subj} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                <div className="w-32 shrink-0 flex items-center gap-2.5 text-xs font-semibold text-zinc-900 dark:text-white">
                  <span className={`w-2 h-2 rounded-full ${SUBJECT_ACCENT[subj]}`} />
                  <span>{subj}</span>
                </div>
                <div className="flex-1 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex text-[11px] font-mono font-semibold tabular-nums">
                  {strongPct > 0 && (
                    <div
                      style={{ width: `${strongPct}%` }}
                      className="bg-emerald-600 text-white flex items-center justify-center px-2.5 truncate transition-all duration-300"
                    >
                      {strongPct}% Strong ({strongCnt}/{total})
                    </div>
                  )}
                  {partialPct > 0 && (
                    <div
                      style={{ width: `${partialPct}%` }}
                      className="bg-blue-600 text-white flex items-center justify-center px-2.5 truncate transition-all duration-300"
                    >
                      {partialPct}% Partial
                    </div>
                  )}
                  {weakPct > 0 && (
                    <div
                      style={{ width: `${weakPct}%` }}
                      className="bg-amber-400 text-zinc-950 flex items-center justify-center px-2.5 truncate transition-all duration-300"
                    >
                      {weakPct}% Weak
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. REVISION MODE DUAL ACTION QUEUES */}
      {studyMode === 'REVISION' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-view-enter">
          {/* Left: Auto-Rotating Serial L1 CWT Queue */}
          <div className="surface-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
            {activeCwtGroup ? (
              <>
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        Auto-Rotating L1 CWT Queue
                      </p>
                      <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white mt-1 tabular-nums">
                        {activeCwtGroup.subject} ({activeCwtGroup.items.length} Remaining)
                      </h3>
                    </div>

                    <div className="flex items-center gap-1">
                      {cwtGroups.map((grp, idx) => {
                        const isActive = grp.subject === activeCwtGroup.subject;
                        return (
                          <button
                            key={grp.subject}
                            type="button"
                            onClick={() => {
                              setCwtRotationStep(idx);
                              setCwtListExpanded(false);
                            }}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                              isActive
                                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                            }`}
                          >
                            {grp.subject.slice(0, 3)} ({grp.items.length})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {(cwtListExpanded
                      ? activeCwtGroup.items
                      : activeCwtGroup.items.slice(0, 3)
                    ).map((ch, idx) => (
                      <div
                        key={ch.id}
                        className="py-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className="w-6 h-6 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                              {ch.chapter}
                            </p>
                            <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">
                              {activeCwtGroup.subject} · L1 CWT Unlocked
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onCompleteCwt(ch.id);
                            setCwtRotationStep((s) => s + 1);
                            setCwtListExpanded(false);
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 shadow-2xs transition-colors inline-flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Mark Done</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {activeCwtGroup.items.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setCwtListExpanded((prev) => !prev)}
                    className="w-full py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-blue-600 dark:text-blue-400 inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>
                      {cwtListExpanded
                        ? 'Show Top 3 Only'
                        : `Expand Full ${activeCwtGroup.subject} List (${activeCwtGroup.items.length})`}
                    </span>
                    {cwtListExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </>
            ) : (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  All Unlocked L1 CWTs Completed ✓
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Strengthen additional chapters in Learning Mode to unlock fresh CWT sets.
                </p>
              </div>
            )}
          </div>

          {/* Right: Multi-Chapter Recall & Mixed Practice */}
          <div className="surface-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                  Multi-Chapter Recall · Complexity-Mapped
                </p>
                <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white mt-1">
                  Cross-Chapter Recall &amp; Exam-Bridge Tests
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Curated from your recent inputs and mentor assignments across target exams.
                </p>
              </div>

              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {recallPapers.map((paper) => (
                  <div
                    key={paper.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                        {paper.title}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                        {paper.source} ·{' '}
                        <span className="text-blue-700 dark:text-blue-400 font-medium">
                          {paper.complexityTag}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchCbtPaper(paper)}
                      className="px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white text-xs font-semibold whitespace-nowrap shrink-0 shadow-2xs transition-colors"
                    >
                      Start Test
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onOpenRecallRequest}
                className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Custom Chapter Mix</span>
              </button>
              <button
                type="button"
                onClick={() => onLaunchCbtPaper(recallPapers[0])}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <span>Launch Recall Paper</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 4. ACTIVE MODE WORKSPACE */}
      <section className="surface-card p-6 sm:p-8 space-y-6">
        {studyMode === 'LEARNING' ? (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  Learning Mode Workspace
                </p>
                <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-white mt-1">
                  Priority Chapters to Master
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Recommended and quickest-win chapters sorted first. Mark subtopics Strong or complete the 5-question drill.
                </p>
              </div>
              <span className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                {learningChapters.length} active chapters
              </span>
            </div>

            {learningChapters.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {learningChapters.map((ch, idx) => {
                  const remaining = ch.subtopics
                    .map((st, originalIdx) => ({ ...st, originalIdx }))
                    .filter((st) => st.status !== 'STRONG');

                  return (
                    <div
                      key={ch.id}
                      className={`p-6 rounded-2xl transition-colors space-y-5 ${
                        ch.recommended
                          ? 'bg-amber-50/40 dark:bg-amber-950/15 ring-1 ring-amber-300/70 dark:ring-amber-700/50'
                          : 'surface-subtle'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
                              {String(idx + 1).padStart(2, '0')}
                            </span>{' '}
                            · {ch.subject}
                            {ch.recommended && (
                              <span className="text-amber-700 dark:text-amber-400 font-semibold">
                                {' '}
                                · Recommended
                              </span>
                            )}
                          </p>
                          <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white mt-1">
                            {ch.chapter}
                          </h3>
                        </div>
                        <span className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums shrink-0">
                          {remaining.length} left
                        </span>
                      </div>

                      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800 bg-white dark:bg-zinc-900 rounded-xl ring-1 ring-zinc-950/[0.04] dark:ring-white/[0.06] overflow-hidden">
                        {remaining.map((st) => {
                          const rowKey = `${ch.id}-${st.originalIdx}`;
                          const isVanishing = vanishingKey === rowKey;
                          return (
                            <div
                              key={st.name}
                              className={`px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 transition-all duration-150 ${
                                isVanishing ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                              }`}
                            >
                              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 flex-1 min-w-[150px]">
                                {st.name}
                              </span>
                              <div className="flex items-center gap-1.5 text-xs font-semibold shrink-0">
                                <button
                                  type="button"
                                  onClick={() => onOpenPractice(ch, st.originalIdx)}
                                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                                >
                                  Practice (5 Qs)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQuickMarkStrong(ch.id, st.originalIdx)}
                                  className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-600 text-emerald-700 dark:text-emerald-300 hover:text-white transition-colors"
                                >
                                  Strong ✓
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onSetSubtopicWeak(ch.id, st.originalIdx)}
                                  className={`px-2.5 py-1.5 rounded-lg transition-colors ${
                                    st.status === 'WEAK'
                                      ? 'bg-amber-500 text-white'
                                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                                  }`}
                                >
                                  Weak
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  All syllabus chapters are currently mastered ✓
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                  Switch to Revision Mode above to run timed CWTs and multi-chapter recall tests.
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Revision Mode Chapter Ledger
                </p>
                <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-white mt-1">
                  Active Revision Chapters
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Synced from solved CWTs and recall papers. Click any row to inspect subtopic percentages.
                </p>
              </div>
              <span className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                {revisionChapters.length} chapters in revision
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 font-semibold">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4">Chapter</th>
                    <th className="py-3 px-4">Revision State</th>
                    <th className="py-3 px-4">Subtopics Coverage</th>
                    <th className="py-3 px-4">Mastery %</th>
                    <th className="py-3 px-4 text-right">Subtopic Drill</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                  {revisionChapters.map((ch, idx) => {
                    const cls = classifyChapter(ch);
                    const avgPct = getChapterAvgPct(ch);
                    const isGreen = avgPct >= 80;
                    const totalSub = ch.totalCatalogSubtopics || ch.subtopics.length;
                    const strongSubEst =
                      cls === 'FULLY_STRONG'
                        ? totalSub
                        : Math.round((avgPct / 100) * totalSub);

                    return (
                      <tr
                        key={ch.id}
                        onClick={() => onOpenChapterModal(ch)}
                        className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 cursor-pointer transition-colors"
                      >
                        <td className="py-4 px-4 font-mono text-zinc-400 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-4 px-4 font-medium text-zinc-700 dark:text-zinc-300">
                          {ch.subject}
                        </td>
                        <td className="py-4 px-4 font-semibold text-zinc-900 dark:text-white">
                          {ch.chapter}
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`font-semibold ${
                              cls === 'FULLY_STRONG'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-blue-700 dark:text-blue-400'
                            }`}
                          >
                            {cls === 'FULLY_STRONG' ? 'Fully Strong' : 'Partially Strong'}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
                          {strongSubEst} / {totalSub}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-24 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                              <div
                                style={{ width: `${avgPct}%` }}
                                className={`h-full rounded-full ${
                                  isGreen
                                    ? 'bg-emerald-600'
                                    : 'bg-gradient-to-r from-blue-600 to-amber-500'
                                }`}
                              />
                            </div>
                            <span
                              className={`font-mono font-bold tabular-nums ${
                                isGreen
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-blue-700 dark:text-blue-400'
                              }`}
                            >
                              {avgPct}%
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                            Inspect ({totalSub})
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* 5. MASTERY LEDGER FOOTER */}
      <footer className="surface-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Mastery Ledger · Exam: {activeExam}</span>
            </p>
            <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white mt-1">
              Strong Chapters Matrix (Click any bar to inspect subtopics)
            </h3>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-2 rounded-xs bg-gradient-to-r from-blue-600 to-amber-500 inline-block" />
              <span>Building (&lt;80%)</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-2 rounded-xs bg-emerald-600 inline-block" />
              <span>Green Signal (≥80%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBJECTS.map((subj) => {
            const strongForExam = syllabus.filter(
              (c) =>
                c.subject === subj &&
                c.exams.includes(activeExam) &&
                (classifyChapter(c) === 'FULLY_STRONG' || classifyChapter(c) === 'PARTIAL')
            );

            return (
              <div
                key={subj}
                className="surface-subtle p-5 space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200/70 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${SUBJECT_ACCENT[subj]}`} />
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">{subj}</span>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {strongForExam.length} chapters
                  </span>
                </div>

                <div className="space-y-4">
                  {strongForExam.length > 0 ? (
                    strongForExam.map((ch) => {
                      const pct = getChapterAvgPct(ch);
                      const isGreen = pct >= 80;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onOpenChapterModal(ch)}
                          className="w-full text-left group space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {ch.chapter}
                            </span>
                            <span
                              className={`font-mono font-bold tabular-nums ${
                                isGreen
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-blue-700 dark:text-blue-400'
                              }`}
                            >
                              {pct}%
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                            <div
                              style={{ width: `${pct}%` }}
                              className={`h-full rounded-full transition-all duration-300 ${
                                isGreen
                                  ? 'bg-emerald-600'
                                  : 'bg-gradient-to-r from-blue-600 to-amber-500'
                              }`}
                            />
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 py-2">
                      No strong chapters mapped for {activeExam} yet.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </footer>
    </main>
  );
};
