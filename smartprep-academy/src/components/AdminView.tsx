import React, { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { CohortStudent, FlaggedQuestion, PaperReminder } from '../types';

interface AdminViewProps {
  cohort: CohortStudent[];
  reminders: PaperReminder[];
  flaggedQuestions: FlaggedQuestion[];
  onDismissFlag: (flagId: string) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  cohort,
  reminders,
  flaggedQuestions,
  onDismissFlag,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedStudent =
    selectedStudentId === 'ALL'
      ? null
      : cohort.find((s) => s.student_id === selectedStudentId) || null;

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    });
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-10 py-10 space-y-8 animate-view-enter">
      {/* Admin Header */}
      <div className="rounded-2xl bg-zinc-900 dark:bg-zinc-900 ring-1 ring-white/10 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.2)] p-7 sm:p-8 flex flex-wrap items-center justify-between gap-5 text-white">
        <div>
          <p className="text-xs font-medium text-blue-400">
            Mentor &amp; Operations Console · Private Cohort Analytics
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight mt-1">
            Admin Cohort Intelligence &amp; Positioning
          </h1>
          <p className="text-xs text-zinc-400 mt-1.5">
            Cohort percentiles, simulated rank bands, paper generation queue, and flagged question triage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <select
            aria-label="Filter by student"
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="h-10 px-3.5 rounded-xl border border-zinc-700 bg-zinc-800 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All Students (Cohort Overview)</option>
            {cohort.map((s) => (
              <option key={s.student_id} value={s.student_id}>
                {s.name} ({s.batch})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => window.print()}
            className="h-10 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Next Paper Reminders */}
      <section className="surface-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-zinc-900 dark:text-white">
              Next Test &amp; Homework Paper Reminders
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Auto-triggered after student test completions for Gemini branch generation.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
            {reminders.length} pending
          </span>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {reminders.map((rem) => {
            const isCopied = copiedId === rem.id;
            return (
              <div
                key={rem.id}
                className="py-4 flex flex-wrap items-center justify-between gap-4 text-xs"
              >
                <div>
                  <p className="text-zinc-800 dark:text-zinc-200">
                    <span className="font-mono font-bold text-zinc-900 dark:text-white">
                      {rem.studentId}
                    </span>{' '}
                    · {rem.summary}
                  </p>
                  <p className="text-amber-700 dark:text-amber-400 font-semibold mt-1">
                    Next action: {rem.actionText}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(rem.id, rem.branchPrompt)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs transition-colors"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Prompt Copied' : 'Copy Branch Prompt'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cohort Positioning Matrix */}
      <section className="surface-card p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-base font-bold text-zinc-900 dark:text-white">
          Cohort Positioning Matrix
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 font-semibold">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">Target Tracks</th>
                <th className="py-3 px-4 text-right">Readiness %</th>
                <th className="py-3 px-4 text-right">Batch Percentile</th>
                <th className="py-3 px-4">Simulated Rank Band</th>
                <th className="py-3 px-4 text-right no-print">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {cohort.map((st) => {
                const isSelected = st.student_id === selectedStudentId;
                return (
                  <tr
                    key={st.student_id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-950/30'
                        : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <td className="py-4 px-4 font-semibold text-zinc-900 dark:text-white">
                      {st.name}{' '}
                      <span className="font-mono font-normal text-zinc-500 dark:text-zinc-400">
                        ({st.student_id})
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-zinc-600 dark:text-zinc-400">
                      {st.batch}
                    </td>
                    <td className="py-4 px-4 text-zinc-700 dark:text-zinc-300">
                      {st.tracks.join(', ')}
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                      {st.readiness}%
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {st.percentile}%ile
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold text-zinc-800 dark:text-zinc-200 tabular-nums">
                      {st.rank_band}
                    </td>
                    <td className="py-4 px-4 text-right no-print">
                      <button
                        type="button"
                        onClick={() => setSelectedStudentId(st.student_id)}
                        className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                      >
                        View Report
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Individual Student Deep-Dive */}
      {selectedStudent && (
        <section className="surface-card ring-blue-500/40 dark:ring-blue-500/40 p-6 sm:p-8 space-y-5 animate-view-enter">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                Individual Mentoring Report: {selectedStudent.name}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Batch: <span className="font-mono">{selectedStudent.batch}</span> · Cohort Percentile:{' '}
                <strong className="font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {selectedStudent.percentile}%ile
                </strong>{' '}
                · Rank Band:{' '}
                <strong className="font-mono text-zinc-900 dark:text-white tabular-nums">
                  {selectedStudent.rank_band}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold no-print transition-colors"
            >
              Print Student PDF
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="surface-subtle p-5">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Overall Readiness
              </p>
              <p className="font-mono text-2xl font-bold text-blue-700 dark:text-blue-400 mt-1.5 tabular-nums">
                {selectedStudent.readiness}%
              </p>
            </div>
            <div className="surface-subtle p-5">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Rolling Accuracy
              </p>
              <p className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1.5 tabular-nums">
                {selectedStudent.accuracy}%
              </p>
            </div>
            <div className="surface-subtle p-5">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Negative Mark Discipline
              </p>
              <p className="font-mono text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1.5 tabular-nums">
                {selectedStudent.discipline}%
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Flagged Questions Queue */}
      <section className="surface-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-zinc-900 dark:text-white">
              Flagged Questions Alert Queue
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Copy the Question ID into your Gemini Error Correction Branch and drop the patch JSON into CBT_Patches.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-rose-700 dark:text-rose-400 tabular-nums">
            {flaggedQuestions.length} open
          </span>
        </div>

        {flaggedQuestions.length > 0 ? (
          <div className="space-y-3">
            {flaggedQuestions.map((flg) => {
              const isCopied = copiedId === flg.id;
              return (
                <div
                  key={flg.id}
                  className="p-5 rounded-xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 flex flex-wrap items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <p className="text-zinc-800 dark:text-zinc-200">
                      <span className="font-mono font-bold text-zinc-900 dark:text-white">
                        {flg.questionId}
                      </span>{' '}
                      · Test: <strong className="font-mono">{flg.testId}</strong> · Reported by{' '}
                      <span className="font-mono">{flg.reportedBy}</span> · {flg.timestamp}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-300 mt-1.5">“{flg.note}”</p>
                  </div>

                  <div className="flex items-center gap-2 no-print">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          flg.id,
                          `Patch Question ${flg.questionId} in test ${flg.testId}: ${flg.note}`
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap hover:opacity-90 transition-opacity"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{isCopied ? 'Copied' : 'Copy for Correction'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDismissFlag(flg.id)}
                      className="px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium transition-colors"
                    >
                      Resolve
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 py-6 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
            No open flagged questions in queue.
          </p>
        )}
      </section>
    </main>
  );
};
