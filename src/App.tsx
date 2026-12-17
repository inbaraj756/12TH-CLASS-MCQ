import { useEffect, useState } from 'react';
import { AppView, Question, SavedLessonProgress, StudentUser, VolumeId } from './types/maths';
import { ALL_LESSONS, getLessonById, getLessonsByVolume, VOLUME_META } from './data/lessons';
import { Navbar } from './components/Navbar';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { VolumeView } from './components/VolumeView';
import { QuizWorkspace } from './components/QuizWorkspace';
import { AnswerKeyView } from './components/AnswerKeyView';
import { CameraScannerModal } from './components/CameraScannerModal';

const STORAGE_KEY = 'xii_maths_mcq_progress_v1';

interface ActiveTestConfig {
  title: string;
  subtitle: string;
  questions: Question[];
  lessonId?: number;
  returnView: 'home' | 'volume';
  volume: VolumeId;
}

export default function App() {
  const [view, setView] = useState<AppView>('login');
  const [activeVolume, setActiveVolume] = useState<VolumeId>(1);
  const [answerFilterVolume, setAnswerFilterVolume] = useState<VolumeId | 'all'>(1);
  const [answerFilterLesson, setAnswerFilterLesson] = useState<number | 'all'>(1);
  const [activeTest, setActiveTest] = useState<ActiveTestConfig | null>(null);

  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<StudentUser | null>(null);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [highlightedQuestionIds, setHighlightedQuestionIds] = useState<string[]>([]);
  const [focusQuestionId, setFocusQuestionId] = useState<string | null>(null);

  const [progressMap, setProgressMap] = useState<Record<number, SavedLessonProgress>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [progressMap]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0 });
  };

  const handleNavigateHome = () => {
    setView('home');
    scrollToTop();
  };

  const handleOpenVolume = (volume: VolumeId) => {
    setActiveVolume(volume);
    setView('volume');
    scrollToTop();
  };

  const handleOpenAnswers = (
    volume?: VolumeId,
    lessonId?: number,
    highlightIds?: string[],
    focusId?: string | null
  ) => {
    const vol = volume ?? activeVolume;
    setAnswerFilterVolume(vol);
    setAnswerFilterLesson(lessonId ?? (vol === 1 ? 1 : 7));
    setHighlightedQuestionIds(highlightIds ?? []);
    setFocusQuestionId(focusId ?? null);
    setView('answers');
    scrollToTop();
  };

  const handleOpenLogin = () => {
    setView('login');
    scrollToTop();
  };

  const handleLoginSuccess = (token: string | null, loggedInUser: StudentUser) => {
    setAuthToken(token);
    setUser(loggedInUser);
    if (loggedInUser.progress && Object.keys(loggedInUser.progress).length > 0) {
      setProgressMap((prev) => ({ ...prev, ...loggedInUser.progress }));
    }
    setView('home');
    scrollToTop();
  };

  const handleLogout = async () => {
    if (authToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${authToken}` },
        });
      } catch {
        // Ignore network errors
      }
    }
    setAuthToken(null);
    setUser(null);
    setView('login');
    scrollToTop();
  };

  const handleStartLessonTest = (lessonId: number, fromView: 'home' | 'volume' = 'home') => {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    setActiveVolume(lesson.volume);
    setActiveTest({
      title: `Lesson ${lesson.id}: ${lesson.title}`,
      subtitle: `Volume ${lesson.volume} · ${lesson.questionCount} Book-Back MCQs`,
      questions: lesson.questions,
      lessonId: lesson.id,
      returnView: fromView,
      volume: lesson.volume,
    });
    setView('test');
    scrollToTop();
  };

  const handleStartVolumeTest = (volume: VolumeId, count?: number) => {
    const lessons = getLessonsByVolume(volume);
    const allQuestions = lessons.flatMap((l) => l.questions);
    const selectedQuestions =
      count && count < allQuestions.length
        ? [...allQuestions].sort(() => Math.random() - 0.5).slice(0, count)
        : allQuestions;

    setActiveVolume(volume);
    setActiveTest({
      title: count
        ? `${VOLUME_META[volume].title} — ${count}-MCQ Mock Test`
        : `${VOLUME_META[volume].title} — Full Test`,
      subtitle: `${VOLUME_META[volume].lessonRangeLabel} · ${selectedQuestions.length} Questions`,
      questions: selectedQuestions,
      returnView: 'volume',
      volume,
    });
    setView('test');
    scrollToTop();
  };

  const handleStartQuickTest = () => {
    const allQuestions = ALL_LESSONS.flatMap((l) => l.questions);
    const sample = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 20);
    setActiveTest({
      title: 'Quick 20-MCQ Mixed Test',
      subtitle: 'Volume 1 & Volume 2 · Lessons 1 to 12',
      questions: sample,
      returnView: 'home',
      volume: activeVolume,
    });
    setView('test');
    scrollToTop();
  };

  const handleTestComplete = async (answers: Record<string, number>, score: number) => {
    if (!activeTest?.lessonId) return;
    const lessonId = activeTest.lessonId;
    const total = activeTest.questions.length;

    const existing = progressMap[lessonId];
    const bestScore = existing ? Math.max(existing.bestScore, score) : score;
    const entry: SavedLessonProgress = {
      lessonId,
      bestScore,
      totalQuestions: total,
      lastAttemptDate: new Date().toISOString(),
      lastAnswers: answers,
    };

    setProgressMap((prev) => ({
      ...prev,
      [lessonId]: entry,
    }));

    if (authToken) {
      try {
        const res = await fetch('/api/progress', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(entry),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.progress && user) {
            setUser({ ...user, progress: data.progress });
          }
        }
      } catch {
        // Local state already updated
      }
    }
  };

  const showLoginOnly = !user || view === 'login';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {!showLoginOnly && (
        <Navbar
          currentView={view}
          activeVolume={activeVolume}
          user={user}
          onNavigateHome={handleNavigateHome}
          onOpenVolume={handleOpenVolume}
          onOpenAnswers={() => handleOpenAnswers()}
          onOpenLogin={handleOpenLogin}
          onOpenScanner={() => setIsScannerOpen(true)}
        />
      )}

      <div className="flex-1">
        {showLoginOnly && (
          <LoginPage
            existingUser={user}
            onSuccess={handleLoginSuccess}
            onGoHome={handleNavigateHome}
            onLogout={handleLogout}
          />
        )}

        {user && view === 'home' && (
          <HomePage
            user={user}
            progressMap={progressMap}
            onOpenVolume={handleOpenVolume}
            onStartLessonTest={(id) => handleStartLessonTest(id, 'home')}
            onOpenAnswers={handleOpenAnswers}
            onOpenLogin={handleOpenLogin}
            onStartQuickTest={handleStartQuickTest}
          />
        )}

        {user && view === 'volume' && (
          <VolumeView
            volume={activeVolume}
            progressMap={progressMap}
            onSwitchVolume={setActiveVolume}
            onBackHome={handleNavigateHome}
            onStartLessonTest={(id) => handleStartLessonTest(id, 'volume')}
            onStartVolumeTest={handleStartVolumeTest}
            onOpenAnswers={handleOpenAnswers}
          />
        )}

        {user && view === 'test' && activeTest && (
          <QuizWorkspace
            title={activeTest.title}
            subtitle={activeTest.subtitle}
            questions={activeTest.questions}
            onExit={() => setView(activeTest.returnView)}
            onComplete={handleTestComplete}
            onOpenAnswers={() =>
              handleOpenAnswers(activeTest.volume, activeTest.lessonId)
            }
          />
        )}

        {user && view === 'answers' && (
          <AnswerKeyView
            key={`${answerFilterVolume}-${answerFilterLesson}-${focusQuestionId || ''}`}
            initialVolume={answerFilterVolume}
            initialLessonId={answerFilterLesson}
            highlightedQuestionIds={highlightedQuestionIds}
            focusQuestionId={focusQuestionId}
            onBackHome={handleNavigateHome}
            onStartLessonTest={(id) => handleStartLessonTest(id, 'home')}
            onOpenScanner={() => setIsScannerOpen(true)}
            onClearHighlights={() => {
              setHighlightedQuestionIds([]);
              setFocusQuestionId(null);
            }}
          />
        )}
      </div>

      {!showLoginOnly && (
        <footer className="mt-12 border-t border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <span>XII Mathematics · Volumes 1 &amp; 2 · Created by Inbaraj</span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleOpenVolume(1)}
                className="hover:text-slate-900 cursor-pointer"
              >
                Volume 1
              </button>
              <button
                type="button"
                onClick={() => handleOpenVolume(2)}
                className="hover:text-slate-900 cursor-pointer"
              >
                Volume 2
              </button>
              <button
                type="button"
                onClick={() => handleOpenAnswers()}
                className="hover:text-slate-900 cursor-pointer"
              >
                Answers
              </button>
              <button
                type="button"
                onClick={handleOpenLogin}
                className="hover:text-slate-900 cursor-pointer"
              >
                {user ? 'Account' : 'Login'}
              </button>
            </div>
          </div>
        </footer>
      )}
      {!showLoginOnly && (
        <CameraScannerModal
          isOpen={isScannerOpen}
          onClose={() => setIsScannerOpen(false)}
          onCheckInAnswerBlock={(lessonId, matchedIds, focusId) => {
            setIsScannerOpen(false);
            handleOpenAnswers(lessonId <= 6 ? 1 : 2, lessonId, matchedIds, focusId);
          }}
        />
      )}
    </div>
  );
}
