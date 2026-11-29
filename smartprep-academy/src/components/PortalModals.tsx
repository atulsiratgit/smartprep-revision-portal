import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { buildPracticeQuestions, getChapterAvgPct } from '../data/mockData';
import { ChapterItem } from '../types';
import { MathText } from './MathText';

interface SubtopicStrengthModalProps {
  chapter: ChapterItem | null;
  activeExam: string;
  onClose: () => void;
}

export const SubtopicStrengthModal: React.FC<SubtopicStrengthModalProps> = ({
  chapter,
  activeExam,
  onClose,
}) => {
  if (!chapter) return null;
  const avgPct = getChapterAvgPct(chapter);

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-900 ring-1 ring-zinc-950/[0.06] dark:ring-white/[0.1] shadow-2xl p-7 space-y-6 animate-view-enter">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {chapter.subject} · {activeExam} · {chapter.totalCatalogSubtopics || chapter.subtopics.length} subtopics · Avg{' '}
              <span className="font-mono font-semibold text-zinc-900 dark:text-white tabular-nums">
                {avgPct}%
              </span>
            </p>
            <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white mt-1">
              {chapter.chapter}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto pr-1 space-y-4">
          {chapter.subtopics.map((st) => {
            const isMastered = st.pct >= 80;
            return (
              <div key={st.name} className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">{st.name}</span>
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isMastered
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-blue-700 dark:text-blue-400'
                    }`}
                  >
                    {st.pct}% · {isMastered ? 'Mastered' : 'Building'}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    style={{ width: `${st.pct}%` }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      isMastered
                        ? 'bg-emerald-600'
                        : 'bg-gradient-to-r from-blue-600 to-amber-500'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

interface SubtopicPracticeModalProps {
  target: { chapter: ChapterItem; subIndex: number } | null;
  onClose: () => void;
  onComplete: (chapterId: string, subIndex: number) => void;
}

export const SubtopicPracticeModal: React.FC<SubtopicPracticeModalProps> = ({
  target,
  onClose,
  onComplete,
}) => {
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const questions = useMemo(() => {
    if (!target) return [];
    const st = target.chapter.subtopics[target.subIndex];
    return buildPracticeQuestions(target.chapter.chapter, st?.name || 'Concept Drill');
  }, [target]);

  if (!target) return null;
  const subtopic = target.chapter.subtopics[target.subIndex];
  const currentQ = questions[qIdx];

  const handleSelectOption = (idx: number) => {
    if (checked) return;
    setSelectedOpt(idx);
    setChecked(true);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      setChecked(false);
    } else {
      onComplete(target.chapter.id, target.subIndex);
      setQIdx(0);
      setSelectedOpt(null);
      setChecked(false);
      setScore(0);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-zinc-900 ring-1 ring-zinc-950/[0.06] dark:ring-white/[0.1] shadow-2xl p-7 space-y-6 animate-view-enter">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums">
              Fixed Subtopic Drill · Question {qIdx + 1} of {questions.length} · Score {score}/{questions.length}
            </p>
            <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white mt-1">
              {target.chapter.chapter} — {subtopic?.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drill"
            className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
            <MathText text={currentQ.stem} />
          </div>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let btnClass =
                'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/30 text-zinc-800 dark:text-zinc-200 hover:border-blue-500';

              if (checked) {
                if (isCorrect) {
                  btnClass =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected) {
                  btnClass =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-xs font-medium flex items-center justify-between gap-3 transition-colors ${btnClass}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono font-bold text-zinc-500 dark:text-zinc-400">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <MathText text={opt} />
                  </span>
                  {checked && isCorrect && (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {checked && (
            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              <strong className="text-zinc-900 dark:text-white">Solution note: </strong>
              <MathText text={currentQ.explanation} />
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Completing all 5 questions updates subtopic mastery.
          </span>
          {qIdx + 1 < questions.length ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Complete 5-Question Set</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface RecallMixModalProps {
  isOpen: boolean;
  syllabus: ChapterItem[];
  onClose: () => void;
  onSubmit: (selectedChapters: string[]) => void;
}

export const RecallMixModal: React.FC<RecallMixModalProps> = ({
  isOpen,
  syllabus,
  onClose,
  onSubmit,
}) => {
  const [selected, setSelected] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggle = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 ring-1 ring-zinc-950/[0.06] dark:ring-white/[0.1] shadow-2xl p-7 space-y-5 animate-view-enter">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white">
            Request Multi-Chapter Recall Mix
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Pick 2–4 chapters to combine into a recall paper. Question complexity is mapped across your target exams.
        </p>

        <div className="max-h-56 overflow-y-auto space-y-1 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 rounded-xl p-3 text-xs">
          {syllabus.map((ch) => {
            const isChecked = selected.includes(ch.chapter);
            return (
              <label
                key={ch.id}
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white dark:hover:bg-zinc-900 cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggle(ch.chapter)}
                    className="rounded border-zinc-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {ch.chapter}
                  </span>
                </span>
                <span className="text-zinc-500 dark:text-zinc-400">{ch.subject}</span>
              </label>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            {selected.length} selected {selected.length < 2 ? '(min 2)' : ''}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={selected.length < 2}
              onClick={() => {
                onSubmit(selected);
                setSelected([]);
              }}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              Queue Recall Paper
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
