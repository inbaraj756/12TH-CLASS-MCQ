import React from 'react';
import { Camera } from 'lucide-react';
import { AppView, StudentUser, VolumeId } from '../types/maths';

interface NavbarProps {
  currentView: AppView;
  activeVolume: VolumeId;
  user: StudentUser | null;
  onNavigateHome: () => void;
  onOpenVolume: (volume: VolumeId) => void;
  onOpenAnswers: (volume?: VolumeId) => void;
  onOpenLogin: () => void;
  onOpenScanner: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  activeVolume,
  user,
  onNavigateHome,
  onOpenVolume,
  onOpenAnswers,
  onOpenLogin,
  onOpenScanner,
}) => {
  const linkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b-2 cursor-pointer ${
      active
        ? 'text-slate-900 border-sky-600'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          XII Maths Mastery
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={onNavigateHome}
            className={linkClass(currentView === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onOpenVolume(1)}
            className={linkClass(currentView === 'volume' && activeVolume === 1)}
          >
            Volume 1
          </button>
          <button
            type="button"
            onClick={() => onOpenVolume(2)}
            className={linkClass(currentView === 'volume' && activeVolume === 2)}
          >
            Volume 2
          </button>
          <button
            type="button"
            onClick={() => onOpenAnswers()}
            className={linkClass(currentView === 'answers')}
          >
            Answer Key
          </button>
          <button
            type="button"
            onClick={onOpenLogin}
            className={linkClass(currentView === 'login')}
          >
            {user ? 'Account' : 'Login'}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenScanner}
            aria-label="Open camera to scan question paper"
            className="px-3.5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>Scan Q</span>
          </button>
        </div>
      </div>

      {/* Mobile compact navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t border-slate-100 px-3 py-2 bg-white text-xs"
      >
        <button
          type="button"
          onClick={onNavigateHome}
          className={`px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
            currentView === 'home' ? 'text-sky-700 font-semibold' : 'text-slate-600'
          }`}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onOpenVolume(1)}
          className={`px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
            currentView === 'volume' && activeVolume === 1 ? 'text-sky-700 font-semibold' : 'text-slate-600'
          }`}
        >
          Vol 1
        </button>
        <button
          type="button"
          onClick={() => onOpenVolume(2)}
          className={`px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
            currentView === 'volume' && activeVolume === 2 ? 'text-sky-700 font-semibold' : 'text-slate-600'
          }`}
        >
          Vol 2
        </button>
        <button
          type="button"
          onClick={() => onOpenAnswers()}
          className={`px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
            currentView === 'answers' ? 'text-sky-700 font-semibold' : 'text-slate-600'
          }`}
        >
          Answers
        </button>
        <button
          type="button"
          onClick={onOpenLogin}
          className={`px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
            currentView === 'login' ? 'text-sky-700 font-semibold' : 'text-slate-600'
          }`}
        >
          {user ? 'Account' : 'Login'}
        </button>
      </nav>
    </header>
  );
};
