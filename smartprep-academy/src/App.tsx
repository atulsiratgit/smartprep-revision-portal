import { useEffect, useState } from 'react';
import { AdminView } from './components/AdminView';
import { CbtExamView } from './components/CbtExamView';
import { LoginView } from './components/LoginView';
import { OnboardingView } from './components/OnboardingView';
import { PortalDashboardView } from './components/PortalDashboardView';
import {
  RecallMixModal,
  SubtopicPracticeModal,
  SubtopicStrengthModal,
} from './components/PortalModals';
import { TopNav } from './components/TopNav';
import {
  DEMO_COHORT,
  INITIAL_FLAGS,
  INITIAL_RECALL_PAPERS,
  INITIAL_REMINDERS,
  INITIAL_SYLLABUS,
} from './data/mockData';
import {
  AppView,
  CbtPaper,
  ChapterItem,
  FlaggedQuestion,
  MasteryStatus,
  RecallPaper,
  StudyMode,
  UserRole,
} from './types';

export function App() {
  const [currentView, setCurrentView] = useState<AppView>('login');
  const [activeRole, setActiveRole] = useState<UserRole>('STUDENT');
  const [studentName, setStudentName] = useState('Smera Mohanty');
  const [studentId, setStudentId] = useState('STU_SMERA');
  const [studentClass, setStudentClass] = useState('Class 12');

  const [studyMode, setStudyMode] = useState<StudyMode>('LEARNING');
  const [selectedExams, setSelectedExams] = useState<string[]>(['JEE Main', 'JEE Advanced']);
  const [activeExam, setActiveExam] = useState('JEE Main');

  const [syllabus, setSyllabus] = useState<ChapterItem[]>(INITIAL_SYLLABUS);
  const [recallPapers, setRecallPapers] = useState<RecallPaper[]>(INITIAL_RECALL_PAPERS);
  const [flaggedQuestions, setFlaggedQuestions] = useState<FlaggedQuestion[]>(INITIAL_FLAGS);

  // Modals
  const [inspectedChapterId, setInspectedChapterId] = useState<string | null>(null);
  const [practiceTarget, setPracticeTarget] = useState<{
    chapter: ChapterItem;
    subIndex: number;
  } | null>(null);
  const [recallModalOpen, setRecallModalOpen] = useState(false);

  // Active CBT paper
  const [activeCbtPaper, setActiveCbtPaper] = useState<CbtPaper | null>(null);

  // Theme state synced with <html class="dark">
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('smartprep_theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('smartprep_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('smartprep_theme', 'light');
    }
  }, [isDark]);

  const handleLoginSuccess = (role: 'STUDENT' | 'PARENT' | 'ADMIN', id: string) => {
    if (role === 'ADMIN') {
      setActiveRole('ADMIN');
      setCurrentView('admin');
      return;
    }
    const matchedStudent = DEMO_COHORT.find(
      (s) => s.student_id.toLowerCase() === id.toLowerCase()
    );
    if (matchedStudent) {
      setStudentName(matchedStudent.name);
      setStudentId(matchedStudent.student_id);
      setSelectedExams(matchedStudent.tracks);
      setActiveExam(matchedStudent.tracks[0] || 'JEE Main');
    } else {
      setStudentId(id);
    }
    setActiveRole(role);
    setCurrentView('portal');
  };

  const handleQuickPortal = (role: 'STUDENT' | 'PARENT') => {
    setActiveRole(role);
    setCurrentView('portal');
  };

  const handleRateChapterInOnboarding = (chapterId: string, status: MasteryStatus) => {
    setSyllabus((prev) =>
      prev.map((ch) => {
        if (ch.id !== chapterId) return ch;
        return {
          ...ch,
          chapterMark: status,
          subtopics: ch.subtopics.map((s) => ({
            ...s,
            status: status === 'STRONG' ? 'STRONG' : status === 'WEAK' ? 'WEAK' : s.status,
            pct: status === 'STRONG' ? 85 : status === 'WEAK' ? 35 : s.pct,
          })),
        };
      })
    );
  };

  const handleOnboardingComplete = (payload: {
    studentId: string;
    studentName: string;
    manager: 'PARENT' | 'SELF';
    exams: string[];
    studentClass: string;
    defaultMode: StudyMode;
    enterRole: 'STUDENT' | 'PARENT' | 'SELF';
  }) => {
    setStudentId(payload.studentId);
    setStudentName(payload.studentName);
    setSelectedExams(payload.exams);
    setActiveExam(payload.exams[0] || 'JEE Main');
    setStudentClass(payload.studentClass);
    setStudyMode(payload.defaultMode);
    setActiveRole(payload.enterRole);
    setCurrentView('portal');
  };

  const handleMarkSubtopicStrong = (chapterId: string, subIndex: number) => {
    setSyllabus((prev) =>
      prev.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const nextSubs = ch.subtopics.map((s, idx) =>
          idx === subIndex ? { ...s, status: 'STRONG' as const, pct: 86 } : s
        );
        const allStrong = nextSubs.every((s) => s.status === 'STRONG');
        return {
          ...ch,
          chapterMark: allStrong ? ('STRONG' as const) : ('IN_PROGRESS' as const),
          subtopics: nextSubs,
        };
      })
    );
  };

  const handleSetSubtopicWeak = (chapterId: string, subIndex: number) => {
    setSyllabus((prev) =>
      prev.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const nextSubs = ch.subtopics.map((s, idx) =>
          idx === subIndex ? { ...s, status: 'WEAK' as const, pct: 38 } : s
        );
        return {
          ...ch,
          chapterMark: 'IN_PROGRESS',
          subtopics: nextSubs,
        };
      })
    );
  };

  const handleCompleteCwt = (chapterId: string) => {
    setSyllabus((prev) =>
      prev.map((ch) => (ch.id === chapterId ? { ...ch, cwtCompleted: true } : ch))
    );
  };

  const handleQueueRecallMix = (chapters: string[]) => {
    const newPaper: RecallPaper = {
      id: `MCR-${Date.now()}`,
      title: `Custom Recall Mix: ${chapters.slice(0, 3).join(' + ')}${
        chapters.length > 3 ? ' +' : ''
      }`,
      source: 'Student Request + Teacher Complexity Map',
      complexityTag: `${selectedExams.join(' & ')} Mapped`,
      exams: selectedExams,
    };
    setRecallPapers((prev) => [newPaper, ...prev]);
    setRecallModalOpen(false);
  };

  const handleLaunchCbt = (paper?: RecallPaper) => {
    const target = paper || recallPapers[0];
    setActiveCbtPaper({
      paper_meta: {
        test_id: target.id,
        track: activeExam,
        level: target.complexityTag,
        title: target.title,
        duration_minutes: 30,
      },
      questions: [
        {
          question_id: 'MCR-Q1',
          subject: 'Physics',
          type: 'MCQ_SINGLE',
          stem_html:
            'Two point charges $+4q$ and $-q$ are separated by distance $d$. Where is the net electric field zero on the line joining them?',
          svg_diagram: `<svg width="300" height="64" viewBox="0 0 300 64"><line x1="20" y1="34" x2="280" y2="34" stroke="#64748B" stroke-width="1.5"/><circle cx="80" cy="34" r="12" fill="#3B49DF"/><text x="69" y="38" fill="#ffffff" font-size="11" font-weight="bold">+4q</text><circle cx="195" cy="34" r="10" fill="#D97706"/><text x="188" y="38" fill="#ffffff" font-size="11" font-weight="bold">-q</text><text x="132" y="22" fill="#475569" font-size="12" font-weight="600">d</text></svg>`,
          options: [
            { key: 'A', text: 'At distance $d$ from $-q$ away from $+4q$' },
            { key: 'B', text: 'At distance $d/2$ between them' },
            { key: 'C', text: 'At distance $2d$ from $+4q$' },
            { key: 'D', text: 'At midpoint' },
          ],
          correct_answer: 'A',
        },
        {
          question_id: 'MCR-Q2',
          subject: 'Mathematics',
          type: 'NUMERICAL',
          stem_html:
            'Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx$. Express $\\frac{4I}{\\pi}$ as an integer.',
          correct_answer: '1',
        },
        {
          question_id: 'MCR-Q3',
          subject: 'Chemistry',
          type: 'MCQ_SINGLE',
          stem_html:
            'In a Daniell cell at $298\\text{ K}$, if the concentration of $\\text{Zn}^{2+}$ is increased $10$-fold while $\\text{Cu}^{2+}$ remains $1\\text{ M}$, how does $E_{\\text{cell}}$ change?',
          options: [
            { key: 'A', text: 'Decreases by $0.0295\\text{ V}$' },
            { key: 'B', text: 'Increases by $0.0295\\text{ V}$' },
            { key: 'C', text: 'Decreases by $0.059\\text{ V}$' },
            { key: 'D', text: 'Remains unchanged' },
          ],
          correct_answer: 'A',
        },
      ],
    });
    setCurrentView('cbt');
  };

  const handleFlagCbtQuestion = (questionId: string, testId: string) => {
    setFlaggedQuestions((prev) => [
      {
        id: `FLG-${Date.now()}`,
        questionId,
        testId,
        reportedBy: studentId,
        note: 'Flagged by student during live NTA CBT assessment for mentor review.',
        timestamp: 'Just now',
      },
      ...prev,
    ]);
  };

  const inspectedChapter =
    syllabus.find((c) => c.id === inspectedChapterId) || null;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <TopNav
        currentView={currentView}
        activeRole={activeRole}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateView={setCurrentView}
        onQuickPortal={handleQuickPortal}
        onStartOnboarding={() => setCurrentView('onboarding')}
        onOpenAdmin={() => {
          setActiveRole('ADMIN');
          setCurrentView('admin');
        }}
      />

      {currentView === 'login' && (
        <LoginView
          onLoginSuccess={handleLoginSuccess}
          onStartOnboarding={() => setCurrentView('onboarding')}
        />
      )}

      {currentView === 'onboarding' && (
        <OnboardingView
          syllabus={syllabus}
          onRateChapter={handleRateChapterInOnboarding}
          onComplete={handleOnboardingComplete}
        />
      )}

      {currentView === 'portal' && (
        <PortalDashboardView
          studentName={studentName}
          studentId={studentId}
          studentClass={studentClass}
          activeRole={activeRole}
          studyMode={studyMode}
          onChangeStudyMode={setStudyMode}
          selectedExams={selectedExams}
          activeExam={activeExam}
          onSelectExam={setActiveExam}
          syllabus={syllabus}
          recallPapers={recallPapers}
          onMarkSubtopicStrong={handleMarkSubtopicStrong}
          onSetSubtopicWeak={handleSetSubtopicWeak}
          onCompleteCwt={handleCompleteCwt}
          onOpenPractice={(chapter, subIndex) =>
            setPracticeTarget({ chapter, subIndex })
          }
          onOpenChapterModal={(chapter) => setInspectedChapterId(chapter.id)}
          onOpenRecallRequest={() => setRecallModalOpen(true)}
          onLaunchCbtPaper={handleLaunchCbt}
        />
      )}

      {currentView === 'admin' && (
        <AdminView
          cohort={DEMO_COHORT}
          reminders={INITIAL_REMINDERS}
          flaggedQuestions={flaggedQuestions}
          onDismissFlag={(flagId) =>
            setFlaggedQuestions((prev) => prev.filter((f) => f.id !== flagId))
          }
        />
      )}

      {currentView === 'cbt' && activeCbtPaper && (
        <CbtExamView
          paper={activeCbtPaper}
          studentId={studentId}
          onFlagQuestion={handleFlagCbtQuestion}
          onExit={() => setCurrentView('portal')}
        />
      )}

      {/* Modals */}
      <SubtopicStrengthModal
        chapter={inspectedChapter}
        activeExam={activeExam}
        onClose={() => setInspectedChapterId(null)}
      />

      <SubtopicPracticeModal
        target={practiceTarget}
        onClose={() => setPracticeTarget(null)}
        onComplete={(chId, subIdx) => {
          handleMarkSubtopicStrong(chId, subIdx);
          setPracticeTarget(null);
        }}
      />

      <RecallMixModal
        isOpen={recallModalOpen}
        syllabus={syllabus}
        onClose={() => setRecallModalOpen(false)}
        onSubmit={handleQueueRecallMix}
      />
    </div>
  );
}

export default App;
