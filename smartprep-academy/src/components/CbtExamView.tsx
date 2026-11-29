import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Flag, RotateCcw } from 'lucide-react';
import { CbtPaper, CbtQuestionStatus } from '../types';
import { MathText } from './MathText';

interface CbtExamViewProps {
  paper: CbtPaper;
  studentId: string;
  onFlagQuestion: (questionId: string, testId: string) => void;
  onExit: () => void;
}

export const CbtExamView: React.FC<CbtExamViewProps> = ({
  paper,
  studentId,
  onFlagQuestion,
  onExit,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [statuses, setStatuses] = useState<Record<number, CbtQuestionStatus>>(() => {
    const init: Record<number, CbtQuestionStatus> = { 0: 'not-answered' };
    for (let i = 1; i < paper.questions.length; i++) {
      init[i] = 'not-visited';
    }
    return init;
  });
  const [secondsLeft, setSecondsLeft] = useState(paper.paper_meta.duration_minutes * 60);
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [saveNotice, setSaveNotice] = useState('Saved Locally ✓');
  const [submittedSummary, setSubmittedSummary] = useState<{
    attempted: number;
    correct: number;
    score: number;
    maxScore: number;
  } | null>(null);

  useEffect(() => {
    if (submittedSummary) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submittedSummary]);

  const currentQ = paper.questions[currentIdx];
  const currentResponse = responses[currentQ.question_id] || '';

  const minutesStr = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secondsStr = String(secondsLeft % 60).padStart(2, '0');

  const jumpToQuestion = (idx: number) => {
    setStatuses((prev) => {
      if (prev[idx] === 'not-visited') {
        return { ...prev, [idx]: 'not-answered' };
      }
      return prev;
    });
    setCurrentIdx(idx);
  };

  const handleSelectOption = (key: string) => {
    setResponses((prev) => ({ ...prev, [currentQ.question_id]: key }));
    setSaveNotice('Saved Locally ✓');
  };

  const handleSaveAndNext = () => {
    const hasAnswer = Boolean((responses[currentQ.question_id] || '').trim());
    setStatuses((prev) => ({
      ...prev,
      [currentIdx]: hasAnswer ? 'answered' : 'not-answered',
    }));
    if (currentIdx + 1 < paper.questions.length) {
      jumpToQuestion(currentIdx + 1);
    }
  };

  const handleMarkReviewAndNext = () => {
    const hasAnswer = Boolean((responses[currentQ.question_id] || '').trim());
    setStatuses((prev) => ({
      ...prev,
      [currentIdx]: hasAnswer ? 'ans-review' : 'review',
    }));
    if (currentIdx + 1 < paper.questions.length) {
      jumpToQuestion(currentIdx + 1);
    }
  };

  const handleClear = () => {
    setResponses((prev) => {
      const next = { ...prev };
      delete next[currentQ.question_id];
      return next;
    });
    setStatuses((prev) => ({ ...prev, [currentIdx]: 'not-answered' }));
  };

  const handleFlag = () => {
    if (!flaggedIds.has(currentQ.question_id)) {
      setFlaggedIds((prev) => new Set(prev).add(currentQ.question_id));
      onFlagQuestion(currentQ.question_id, paper.paper_meta.test_id);
    }
    setSaveNotice(`Flagged ${currentQ.question_id} for Mentor ✓`);
  };

  const handleSubmitTest = () => {
    let attempted = 0;
    let correct = 0;
    let score = 0;
    paper.questions.forEach((q) => {
      const ans = (responses[q.question_id] || '').trim();
      if (ans) {
        attempted++;
        if (ans === q.correct_answer) {
          correct++;
          score += 4;
        } else {
          score -= 1;
        }
      }
    });
    setSubmittedSummary({
      attempted,
      correct,
      score,
      maxScore: paper.questions.length * 4,
    });
  };

  const getPaletteStyle = (st: CbtQuestionStatus) => {
    switch (st) {
      case 'answered':
        return 'bg-emerald-600 text-white border-emerald-600 rounded-t-xl rounded-b-md';
      case 'not-answered':
        return 'bg-rose-600 text-white border-rose-600 rounded-t-md rounded-b-xl';
      case 'review':
        return 'bg-blue-600 text-white border-blue-600 rounded-full';
      case 'ans-review':
        return 'bg-blue-600 text-white border-blue-600 rounded-full ring-2 ring-emerald-400';
      default:
        return 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 rounded-lg';
    }
  };

  return (
    <section className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950 animate-view-enter">
      {/* CBT Header Bar */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200/80 dark:border-zinc-800 px-5 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            {paper.paper_meta.track} · {paper.paper_meta.level} ·{' '}
            <span className="font-mono">{studentId}</span>
          </p>
          <h1 className="font-display text-base font-bold text-zinc-900 dark:text-white mt-0.5">
            {paper.paper_meta.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-lg">
            {saveNotice}
          </span>
          <div className="px-3.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 font-mono text-sm font-bold text-zinc-900 dark:text-white tabular-nums">
            {minutesStr}:{secondsStr}
          </div>
          <button
            type="button"
            onClick={handleSubmitTest}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap"
          >
            Submit Test
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Question Viewport (9 cols) */}
        <div className="lg:col-span-9 surface-card p-7 sm:p-9 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <span className="font-display font-bold text-sm text-zinc-900 dark:text-white tabular-nums">
                Question {currentIdx + 1} of {paper.questions.length}{' '}
                <span className="font-mono text-xs font-normal text-zinc-500 dark:text-zinc-400">
                  ({currentQ.question_id})
                </span>
              </span>

              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {currentQ.subject} · {currentQ.type === 'NUMERICAL' ? 'Numerical' : 'Single Choice'} · +4 / -1
                </span>
                <button
                  type="button"
                  onClick={handleFlag}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    flaggedIds.has(currentQ.question_id)
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                      : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-amber-500'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{flaggedIds.has(currentQ.question_id) ? 'Flagged' : 'Flag Question'}</span>
                </button>
              </div>
            </div>

            <div className="text-base leading-relaxed text-zinc-900 dark:text-zinc-100">
              <MathText text={currentQ.stem_html} />
            </div>

            {currentQ.svg_diagram && (
              <div className="my-4 p-5 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/70 dark:border-zinc-800 flex justify-center">
                <div
                  className="dark:invert-[0.88] dark:hue-rotate-180"
                  dangerouslySetInnerHTML={{ __html: currentQ.svg_diagram }}
                />
              </div>
            )}

            {currentQ.type === 'NUMERICAL' ? (
              <div className="pt-2 space-y-2">
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                  Enter Numerical Value
                </label>
                <input
                  type="number"
                  step="any"
                  value={currentResponse}
                  onChange={(e) => handleSelectOption(e.target.value)}
                  placeholder="Enter integer or decimal"
                  className="w-64 h-11 px-4 rounded-xl border-2 border-blue-500 bg-zinc-50 dark:bg-zinc-950 font-mono text-sm font-bold text-zinc-900 dark:text-white focus:outline-none"
                />
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                {(currentQ.options || []).map((opt) => {
                  const isChecked = currentResponse === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => handleSelectOption(opt.key)}
                      className={`w-full text-left flex items-center gap-4 p-4 rounded-xl border text-sm transition-all ${
                        isChecked
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-zinc-900 dark:text-white shadow-2xs'
                          : 'border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                          isChecked
                            ? 'bg-blue-600 text-white'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <MathText text={opt.text} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-6 mt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSaveAndNext}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-2xs transition-colors"
              >
                Save &amp; Next
              </button>
              <button
                type="button"
                onClick={handleMarkReviewAndNext}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-2xs transition-colors"
              >
                Mark for Review &amp; Next
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => jumpToQuestion(currentIdx - 1)}
                className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 inline-flex items-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={currentIdx + 1 >= paper.questions.length}
                onClick={() => jumpToQuestion(currentIdx + 1)}
                className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 inline-flex items-center gap-1 transition-colors"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Question Palette (3 cols) */}
        <aside className="lg:col-span-3 surface-card p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3.5">
                Question Palette
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {paper.questions.map((q, idx) => {
                  const st = statuses[idx] || 'not-visited';
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.question_id}
                      type="button"
                      onClick={() => jumpToQuestion(idx)}
                      className={`w-10 h-10 border font-mono text-xs font-bold flex items-center justify-center transition-transform tabular-nums ${getPaletteStyle(
                        st
                      )} ${isCurrent ? 'ring-2 ring-zinc-900 dark:ring-white scale-105' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 border-t border-zinc-100 dark:border-zinc-800 space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400">
              <p className="font-semibold text-zinc-800 dark:text-zinc-200 mb-2">Legend</p>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-t-md rounded-b-xs bg-emerald-600 inline-block shrink-0" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-t-xs rounded-b-md bg-rose-600 inline-block shrink-0" />
                <span>Not Answered</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-blue-600 inline-block shrink-0" />
                <span>Marked for Review</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 inline-block shrink-0" />
                <span>Not Visited</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="w-full py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portal</span>
          </button>
        </aside>
      </div>

      {/* Submission Summary Modal */}
      {submittedSummary && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 ring-1 ring-zinc-950/[0.06] dark:ring-white/[0.1] shadow-2xl p-7 space-y-6 text-center animate-view-enter">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                Test Submitted
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {paper.paper_meta.title}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="surface-subtle p-3.5">
                <p className="text-zinc-500 dark:text-zinc-400">Attempted</p>
                <p className="font-mono font-bold text-lg text-zinc-900 dark:text-white mt-0.5 tabular-nums">
                  {submittedSummary.attempted}/{paper.questions.length}
                </p>
              </div>
              <div className="surface-subtle p-3.5">
                <p className="text-zinc-500 dark:text-zinc-400">Correct</p>
                <p className="font-mono font-bold text-lg text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                  {submittedSummary.correct}
                </p>
              </div>
              <div className="surface-subtle p-3.5">
                <p className="text-zinc-500 dark:text-zinc-400">Score</p>
                <p className="font-mono font-bold text-lg text-blue-700 dark:text-blue-400 mt-0.5 tabular-nums">
                  {submittedSummary.score}/{submittedSummary.maxScore}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onExit}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              Return to Portal Dashboard
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
