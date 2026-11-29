import React, { useState } from 'react';
import { ArrowRight, BookOpen, ShieldCheck, Users } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (role: 'STUDENT' | 'PARENT' | 'ADMIN', userId: string) => void;
  onStartOnboarding: () => void;
}

type LoginTab = 'STUDENT' | 'PARENT' | 'ADMIN';

const ROLE_CONFIG: Record<
  LoginTab,
  {
    label: string;
    idLabel: string;
    defaultId: string;
    pinLabel: string;
    pinHint: string;
    defaultPin: string;
  }
> = {
  STUDENT: {
    label: 'Student',
    idLabel: 'Student ID',
    defaultId: 'STU_SMERA',
    pinLabel: 'Student Security PIN',
    pinHint: 'Demo PIN: 2026',
    defaultPin: '2026',
  },
  PARENT: {
    label: 'Parent',
    idLabel: 'Student ID or Parent Email',
    defaultId: 'STU_SMERA',
    pinLabel: 'Parent Security PIN',
    pinHint: 'Demo Parent PIN: 9999',
    defaultPin: '9999',
  },
  ADMIN: {
    label: 'Mentor / Admin',
    idLabel: 'Mentor / Admin ID',
    defaultId: 'ADMIN_01',
    pinLabel: 'Admin Security PIN',
    pinHint: 'Demo Admin PIN: 1234',
    defaultPin: '1234',
  },
};

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onStartOnboarding,
}) => {
  const [roleTab, setRoleTab] = useState<LoginTab>('STUDENT');
  const [userId, setUserId] = useState(ROLE_CONFIG.STUDENT.defaultId);
  const [pin, setPin] = useState(ROLE_CONFIG.STUDENT.defaultPin);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const cfg = ROLE_CONFIG[roleTab];

  const handleRoleSwitch = (nextRole: LoginTab) => {
    setRoleTab(nextRole);
    setUserId(ROLE_CONFIG[nextRole].defaultId);
    setPin(ROLE_CONFIG[nextRole].defaultPin);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const trimmedId = userId.trim();
    const trimmedPin = pin.trim();
    if (!trimmedId || !trimmedPin) {
      setErrorMsg('Please enter both your Portal ID and 4-digit security PIN.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (roleTab === 'ADMIN' || trimmedId.toUpperCase().startsWith('ADMIN') || trimmedPin === '1234') {
        onLoginSuccess('ADMIN', trimmedId);
      } else if (roleTab === 'PARENT' || trimmedPin === '9999') {
        onLoginSuccess('PARENT', trimmedId);
      } else {
        onLoginSuccess('STUDENT', trimmedId);
      }
    }, 160);
  };

  return (
    <main className="flex-1 flex items-center justify-center px-5 sm:px-10 py-14 animate-view-enter">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Minimalist Slate Overview */}
        <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-12 rounded-2xl bg-zinc-900 dark:bg-zinc-900 ring-1 ring-white/10 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.2)] text-white">
          <div className="space-y-6">
            <p className="text-xs font-medium text-blue-400 tracking-wide">
              JEE Main · JEE Advanced · NEET UG · IB · Olympiad
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.16] text-balance">
              Precision syllabus mastery and NTA exam readiness.
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
              Built for disciplined daily learning, automated chapter-wise test rotation, and transparent cohort mentoring.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-800 space-y-5">
            <div className="flex items-start gap-3.5">
              <BookOpen className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">Adaptive Learning &amp; Revision Modes</p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Isolate weak subtopics for rapid drills or switch into timed CWT queues and cross-chapter recall papers.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Users className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">Role-Separated Oversight</p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Dedicated views for students, parent fee &amp; advisory ledgers, and mentor cohort percentile intelligence.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">Authentic NTA CBT Assessment</p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  KaTeX equations, live question palette states, numerical inputs, and instant mentor flag reporting.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Minimalist Sign-In Card */}
        <div className="lg:col-span-6 p-8 sm:p-12 surface-card flex flex-col justify-between">
          <div>
            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
                Sign in to your portal
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5">
                Enter your Student ID (such as <span className="font-mono text-zinc-800 dark:text-zinc-200">STU_SMERA</span>) and security PIN.
              </p>
            </div>

            {/* Segmented Role Control */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 mb-7">
              {(['STUDENT', 'PARENT', 'ADMIN'] as LoginTab[]).map((tab) => {
                const active = roleTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleRoleSwitch(tab)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {ROLE_CONFIG[tab].label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                  {cfg.idLabel}
                </label>
                <input
                  type="text"
                  required
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm font-medium text-zinc-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {cfg.pinLabel}
                  </label>
                  <span className="text-xs font-mono text-blue-600 dark:text-blue-400">
                    {cfg.pinHint}
                  </span>
                </div>
                <input
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-950 text-sm font-mono tracking-widest text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow"
                />
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99]"
              >
                <span>{loading ? 'Signing in...' : 'Enter Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">New student or parent?</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Complete the 5-step baseline setup in ~90 seconds.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartOnboarding}
              className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-semibold whitespace-nowrap shrink-0 shadow-2xs transition-colors"
            >
              Start Setup
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
