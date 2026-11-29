import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, GraduationCap, Users } from 'lucide-react';
import {
  CLASSES,
  CORE_EXAMS,
  OTHER_EXAMS,
  STAGES_JUNIOR,
  STAGES_SENIOR,
} from '../data/mockData';
import { ChapterItem, MasteryStatus, StudyMode, SubjectName } from '../types';

interface OnboardingViewProps {
  syllabus: ChapterItem[];
  onRateChapter: (chapterId: string, status: MasteryStatus) => void;
  onComplete: (payload: {
    studentId: string;
    studentName: string;
    manager: 'PARENT' | 'SELF';
    exams: string[];
    studentClass: string;
    defaultMode: StudyMode;
    enterRole: 'STUDENT' | 'PARENT' | 'SELF';
  }) => void;
}

const SUBJECTS: SubjectName[] = ['Physics', 'Chemistry', 'Mathematics'];

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  syllabus,
  onRateChapter,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [manager, setManager] = useState<'PARENT' | 'SELF'>('PARENT');

  const [googleFilled, setGoogleFilled] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentWa, setStudentWa] = useState('');
  const [parentWa, setParentWa] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [studentPin, setStudentPin] = useState('2026');
  const [parentPin, setParentPin] = useState('9999');

  const [selectedExams, setSelectedExams] = useState<string[]>(['JEE Main', 'JEE Advanced']);
  const [examQuery, setExamQuery] = useState('');

  const [selectedClass, setSelectedClass] = useState('Class 12');
  const [stageIdx, setStageIdx] = useState(0);

  const [subjectIdx, setSubjectIdx] = useState(0);
  const [ratedIds, setRatedIds] = useState<Set<string>>(new Set());
  const [vanishingId, setVanishingId] = useState<string | null>(null);

  const isJunior = ['Class 8', 'Class 9', 'Class 10'].includes(selectedClass);
  const activeStages = isJunior ? STAGES_JUNIOR : STAGES_SENIOR;
  const safeStageIdx = stageIdx >= activeStages.length ? 0 : stageIdx;

  const stepLabels: Record<number, string> = {
    1: 'Step 1 of 5 · Account Manager',
    2: 'Step 2 of 5 · Profile & Security PIN',
    3: 'Step 3 of 5 · Target Exams',
    4: 'Step 4 of 5 · Class & Preparation Stage',
    5: 'Step 5 of 5 · Subject-Wise Chapter Baseline',
    6: 'Setup Complete',
  };

  const handleGoogleAutofill = () => {
    setStudentName('Aarav Sharma');
    setStudentEmail('aarav.sharma@gmail.com');
    setGoogleFilled(true);
  };

  const toggleExam = (ex: string) => {
    setSelectedExams((prev) => {
      if (prev.includes(ex)) {
        return prev.length > 1 ? prev.filter((item) => item !== ex) : prev;
      }
      return [...prev, ex];
    });
  };

  const handleExamEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = examQuery.trim();
      if (val && !selectedExams.includes(val)) {
        setSelectedExams((prev) => [...prev, val]);
        setExamQuery('');
      }
    }
  };

  const handleRate = (chId: string, status: MasteryStatus) => {
    setVanishingId(chId);
    setTimeout(() => {
      onRateChapter(chId, status);
      setRatedIds((prev) => new Set(prev).add(chId));
      setVanishingId(null);
    }, 160);
  };

  const handleBack = () => {
    if (step === 5 && subjectIdx > 0) {
      setSubjectIdx((prev) => prev - 1);
      return;
    }
    if (step > 1 && step <= 5) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const currentSubject = SUBJECTS[subjectIdx];
  const unratedChapters = syllabus
    .filter((c) => c.subject === currentSubject && !ratedIds.has(c.id))
    .slice(0, 6);

  const rawFirstName =
    (studentName || 'Aarav Sharma').trim().split(' ')[0].replace(/[^a-zA-Z]/g, '') || 'Aarav';
  const generatedId = `${rawFirstName}_01`;

  return (
    <section className="flex-1 flex items-center justify-center px-5 sm:px-10 py-14 animate-view-enter">
      <div className="max-w-3xl w-full surface-card overflow-hidden">
        {/* Progress Header */}
        <div className="px-8 sm:px-10 py-5 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/50">
          <div className="flex items-center justify-between text-xs font-medium mb-3.5">
            <button
              type="button"
              onClick={handleBack}
              className={`inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline ${
                step === 1 || step === 6 ? 'invisible' : 'visible'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="font-semibold text-zinc-900 dark:text-white">{stepLabels[step]}</span>
            <span className="text-zinc-500 dark:text-zinc-400 tabular-nums">~90 secs</span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-1 rounded-full transition-colors ${
                  step === 6 || s <= step
                    ? 'bg-blue-600 dark:bg-blue-500'
                    : 'bg-zinc-200 dark:bg-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Wizard Content */}
        <div className="p-8 sm:p-10">
          {step === 1 && (
            <div className="space-y-7 animate-view-enter">
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  Question 1 · One-touch selection
                </p>
                <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mt-1.5">
                  Who is setting up this account?
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Select an option below to proceed immediately.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <button
                  type="button"
                  onClick={() => {
                    setManager('PARENT');
                    setStep(2);
                  }}
                  className="text-left p-6 rounded-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 bg-zinc-50/40 dark:bg-zinc-800/30 hover:bg-white dark:hover:bg-zinc-800/60 hover:shadow-md transition-all group space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      Select <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-zinc-900 dark:text-white">
                      Parent / Guardian
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                      Full parent oversight for fee ledger, mentor notes, and cohort analytics alongside a separate student PIN.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setManager('SELF');
                    setStep(2);
                  }}
                  className="text-left p-6 rounded-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-500 bg-zinc-50/40 dark:bg-zinc-800/30 hover:bg-white dark:hover:bg-zinc-800/60 hover:shadow-md transition-all group space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      Select <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-zinc-900 dark:text-white">
                      Student Managing Myself
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                      Single student PIN with direct access to all academic planning, drills, and fee records.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-view-enter">
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Question 2</p>
                <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mt-1.5">
                  Student Profile, Contacts &amp; PIN
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Use 1-click Google auto-fill or enter contact details directly.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/70 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                {googleFilled ? (
                  <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      Populated from Google: <strong>Aarav Sharma</strong> (aarav.sharma@gmail.com)
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400 text-sm shadow-2xs">
                        G
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                          1-Click Google Auto-Fill
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Auto-populates student name and primary email
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleGoogleAutofill}
                      className="px-4 py-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-900 dark:text-white shadow-2xs transition-colors"
                    >
                      Continue with Google
                    </button>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Student Full Name
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Student WhatsApp Number
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={studentWa}
                      onChange={(e) => setStudentWa(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full h-11 px-3.5 rounded-r-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm text-zinc-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                {manager === 'PARENT' && (
                  <div>
                    <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                      Parent WhatsApp Number
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={parentWa}
                        onChange={(e) => setParentWa(e.target.value)}
                        placeholder="98765 00000"
                        className="w-full h-11 px-3.5 rounded-r-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm text-zinc-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Student Email ID
                  </label>
                  <input
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="student@gmail.com"
                    className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Parent / Secondary Email ID
                  </label>
                  <input
                    type="email"
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="parent@gmail.com"
                    className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div
                className={`p-5 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/70 dark:border-zinc-800 grid grid-cols-1 ${
                  manager === 'PARENT' ? 'sm:grid-cols-2' : ''
                } gap-5 text-xs`}
              >
                <div>
                  <label className="block font-semibold text-zinc-800 dark:text-zinc-200 mb-2">
                    Create Student PIN (4 Digits)
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={studentPin}
                    onChange={(e) => setStudentPin(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 font-mono font-bold tracking-widest text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                {manager === 'PARENT' && (
                  <div>
                    <label className="block font-semibold text-zinc-800 dark:text-zinc-200 mb-2">
                      Create Parent PIN (4 Digits)
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={parentPin}
                      onChange={(e) => setParentPin(e.target.value)}
                      className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 font-mono font-bold tracking-widest text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <span>Continue to Target Exams</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-view-enter">
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Question 3</p>
                <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mt-1.5">
                  Which exams are you targeting?
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Select multiple exams to activate multi-exam readiness tracking.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-950 min-h-[56px] flex flex-wrap items-center gap-2">
                {selectedExams.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => toggleExam(ex)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold hover:opacity-85 transition-opacity"
                  >
                    <span>{ex}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
                <input
                  type="text"
                  value={examQuery}
                  onChange={(e) => setExamQuery(e.target.value)}
                  onKeyDown={handleExamEnter}
                  placeholder="Type exam name and press Enter..."
                  className="flex-1 min-w-[180px] bg-transparent text-xs font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none py-1 px-1.5"
                />
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Core Focus Tracks</p>
                <div className="flex flex-wrap gap-2">
                  {CORE_EXAMS.filter(
                    (ex) => !examQuery || ex.toLowerCase().includes(examQuery.toLowerCase())
                  ).map((ex) => {
                    const active = selectedExams.includes(ex);
                    return (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => toggleExam(ex)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                          active
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {ex}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Boards &amp; Olympiads</p>
                <div className="flex flex-wrap gap-2">
                  {OTHER_EXAMS.filter(
                    (ex) => !examQuery || ex.toLowerCase().includes(examQuery.toLowerCase())
                  ).map((ex) => {
                    const active = selectedExams.includes(ex);
                    return (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => toggleExam(ex)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                          active
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {ex}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <span>Continue to Class &amp; Stage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-view-enter">
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Question 4</p>
                <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mt-1.5">
                  Current Class &amp; Preparation Stage
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Configures your default workspace mode (Learning vs. Revision).
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-2.5">
                  Select Current Class
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {CLASSES.map((cls) => {
                    const active = selectedClass === cls;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => {
                          setSelectedClass(cls);
                          setStageIdx(0);
                        }}
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                          active
                            ? 'border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-xs'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-2.5">
                  Which stage are you in right now?
                </label>
                <div className="space-y-3">
                  {activeStages.map((st, idx) => {
                    const active = safeStageIdx === idx;
                    return (
                      <button
                        key={st.title}
                        type="button"
                        onClick={() => setStageIdx(idx)}
                        className={`w-full text-left p-5 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                          active
                            ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 shadow-2xs'
                            : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                            {st.title}
                          </div>
                          <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            {st.secondary}
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            active
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-zinc-300 dark:border-zinc-600'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSubjectIdx(0);
                    setRatedIds(new Set());
                    setStep(5);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <span>Continue to Subject Baseline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 animate-view-enter">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    Subject {subjectIdx + 1} of {SUBJECTS.length} · {currentSubject}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                    Rate Initial {currentSubject} Chapters
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    Tap Strong, Weak, or In Progress. Rated chapters advance automatically.
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {SUBJECTS.map((subj, idx) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSubjectIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        idx === subjectIdx
                          ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                          : idx < subjectIdx
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {idx < subjectIdx ? '✓ ' : ''}
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              {unratedChapters.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {unratedChapters.map((ch) => (
                    <div
                      key={ch.id}
                      className={`p-5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 flex flex-col justify-between gap-4 transition-all duration-150 ${
                        vanishingId === ch.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                      }`}
                    >
                      <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                        {ch.chapter}
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => handleRate(ch.id, 'STRONG')}
                          className="py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-600 text-emerald-700 dark:text-emerald-300 hover:text-white border border-emerald-200/80 dark:border-emerald-800 transition-colors"
                        >
                          Strong
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate(ch.id, 'WEAK')}
                          className="py-2 rounded-lg bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-700 dark:text-amber-300 hover:text-white border border-amber-200/80 dark:border-amber-800 transition-colors"
                        >
                          Weak
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate(ch.id, 'IN_PROGRESS')}
                          className="py-2 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white border border-blue-200/80 dark:border-blue-800 transition-colors"
                        >
                          In Progress
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center rounded-xl border border-dashed border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/20 text-sm">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    {currentSubject} initial chapters rated ✓
                  </p>
                </div>
              )}

              <div className="pt-5 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Modify chapters and subtopics anytime from your workspace.
                </span>
                {subjectIdx < SUBJECTS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setSubjectIdx((prev) => prev + 1)}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    <span>Next Subject: {SUBJECTS[subjectIdx + 1]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStep(6)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Complete Setup &amp; Generate ID</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="text-center py-8 space-y-6 animate-view-enter">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
                  Onboarding Complete
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5">
                  Your natural Student ID and adaptive syllabus baseline are ready.
                </p>
              </div>

              <div className="max-w-md mx-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 divide-y divide-zinc-200 dark:divide-zinc-800 text-left text-xs">
                <div className="px-5 py-4 flex justify-between items-center">
                  <span className="text-zinc-500 dark:text-zinc-400">Your Student ID</span>
                  <span className="font-mono font-bold text-base text-blue-600 dark:text-blue-400">
                    {generatedId}
                  </span>
                </div>
                <div className="px-5 py-3.5 flex justify-between items-center">
                  <span className="text-zinc-500 dark:text-zinc-400">Account Manager</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{manager}</span>
                </div>
                <div className="px-5 py-3.5 flex justify-between items-center">
                  <span className="text-zinc-500 dark:text-zinc-400">Security PIN(s)</span>
                  <span className="font-mono font-semibold text-zinc-900 dark:text-white">
                    {manager === 'PARENT'
                      ? `Student: ${studentPin} · Parent: ${parentPin}`
                      : `Student: ${studentPin}`}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onComplete({
                      studentId: generatedId,
                      studentName: studentName || 'Aarav Sharma',
                      manager,
                      exams: selectedExams,
                      studentClass: selectedClass,
                      defaultMode: activeStages[safeStageIdx].defaultMode,
                      enterRole: manager === 'SELF' ? 'SELF' : 'STUDENT',
                    })
                  }
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Enter Student Portal
                </button>
                {manager === 'PARENT' && (
                  <button
                    type="button"
                    onClick={() =>
                      onComplete({
                        studentId: generatedId,
                        studentName: studentName || 'Aarav Sharma',
                        manager,
                        exams: selectedExams,
                        studentClass: selectedClass,
                        defaultMode: activeStages[safeStageIdx].defaultMode,
                        enterRole: 'PARENT',
                      })
                    }
                    className="px-6 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-semibold shadow-2xs transition-colors"
                  >
                    Enter Parent Portal
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
