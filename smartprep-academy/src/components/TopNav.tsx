import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { AppView, UserRole } from '../types';

interface TopNavProps {
  currentView: AppView;
  activeRole: UserRole;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateView: (view: AppView) => void;
  onQuickPortal: (role: 'STUDENT' | 'PARENT') => void;
  onStartOnboarding: () => void;
  onOpenAdmin: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentView,
  activeRole,
  isDark,
  onToggleTheme,
  onNavigateView,
  onQuickPortal,
  onStartOnboarding,
  onOpenAdmin,
}) => {
  const isStudentActive = currentView === 'portal' && (activeRole === 'STUDENT' || activeRole === 'SELF');
  const isParentActive = currentView === 'portal' && activeRole === 'PARENT';
  const isAdminActive = currentView === 'admin';
  const isOnboardingActive = currentView === 'onboarding';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-zinc-200/70 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-lg">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Minimalist wordmark */}
        <button
          type="button"
          onClick={() => onNavigateView('login')}
          className="font-display text-[17px] font-bold tracking-tight text-zinc-900 dark:text-white whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          Smartprep Academy
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-[13px] font-medium">
          <button
            type="button"
            onClick={() => onQuickPortal('STUDENT')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isStudentActive
                ? 'border-blue-600 text-zinc-950 dark:text-white font-semibold'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => onQuickPortal('PARENT')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isParentActive
                ? 'border-blue-600 text-zinc-950 dark:text-white font-semibold'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Parent
          </button>
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isAdminActive
                ? 'border-blue-600 text-zinc-950 dark:text-white font-semibold'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Admin
          </button>
          <button
            type="button"
            onClick={onStartOnboarding}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              isOnboardingActive
                ? 'border-blue-600 text-zinc-950 dark:text-white font-semibold'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Onboarding
          </button>
        </nav>

        {/* Zone 3: Theme toggle + Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 px-3 rounded-lg bg-zinc-100/80 dark:bg-zinc-900 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-zinc-600" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('login')}
            className="h-9 px-4 rounded-lg bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold whitespace-nowrap shrink-0 shadow-xs transition-colors"
          >
            {currentView === 'login' ? 'Sign In' : 'Switch Account'}
          </button>
        </div>
      </div>

      {/* Mobile secondary nav strip */}
      <div className="md:hidden border-t border-zinc-100 dark:border-zinc-800 px-5 py-2 flex items-center justify-between gap-2 overflow-x-auto text-xs font-medium">
        <button
          type="button"
          onClick={() => onQuickPortal('STUDENT')}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
            isStudentActive ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          Student
        </button>
        <button
          type="button"
          onClick={() => onQuickPortal('PARENT')}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
            isParentActive ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          Parent
        </button>
        <button
          type="button"
          onClick={onOpenAdmin}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
            isAdminActive ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          Admin
        </button>
        <button
          type="button"
          onClick={onStartOnboarding}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
            isOnboardingActive ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          Onboarding
        </button>
      </div>
    </header>
  );
};
