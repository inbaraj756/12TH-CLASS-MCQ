import React, { useState } from 'react';
import { ArrowRight, FileText, UserCheck } from 'lucide-react';
import { SavedLessonProgress, StudentUser, VolumeId } from '../types/maths';
import { getLessonsByVolume, VOLUME_META } from '../data/lessons';

interface HomePageProps {
  user: StudentUser | null;
  progressMap: Record<number, SavedLessonProgress>;
  onOpenVolume: (volume: VolumeId) => void;
  onStartLessonTest: (lessonId: number) => void;
  onOpenAnswers: (volume?: VolumeId, lessonId?: number) => void;
  onOpenLogin: () => void;
  onStartQuickTest: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  progressMap,
  onOpenVolume,
  onStartLessonTest,
  onOpenAnswers,
  onOpenLogin,
  onStartQuickTest,
}) => {
  const [tabVolume, setTabVolume] = useState<VolumeId>(1);
  const lessons = getLessonsByVolume(tabVolume);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Clean Hero with the 2 Volume Buttons */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>Class XII Mathematics · Book-Back One-Mark MCQs · Created by Inbaraj</span>
          {user ? (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{user.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="font-semibold text-sky-700 hover:underline cursor-pointer"
            >
              Sign in with OTP
            </button>
          )}
        </div>

        <div className="space-y-3 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15] [text-wrap:balance]">
            12th Maths Volume 1 &amp; Volume 2 MCQ Practice
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Pick Volume 1 for the first 6 lessons or Volume 2 for the second 6 lessons, then review
            complete answers with step-by-step solutions.
          </p>
        </div>

        {/* Two Simple, Prominent Volume Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onOpenVolume(1)}
            className="group p-6 text-left bg-sky-600 hover:bg-sky-700 text-white rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-xs font-medium text-sky-100 tabular-nums">
                First 6 Lessons · {VOLUME_META[1].totalQuestions} MCQs
              </div>
              <div className="mt-1 font-display text-xl font-bold">12th Maths Volume 1</div>
            </div>
            <ArrowRight
              className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onOpenVolume(2)}
            className="group p-6 text-left bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-xs font-medium text-emerald-100 tabular-nums">
                Second 6 Lessons · {VOLUME_META[2].totalQuestions} MCQs
              </div>
              <div className="mt-1 font-display text-xl font-bold">12th Maths Volume 2</div>
            </div>
            <ArrowRight
              className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* Clean Single-Column Tabbed Lesson List (6 lessons visible at a time) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTabVolume(1)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                tabVolume === 1
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Volume 1 (Lessons 1–6)
            </button>
            <button
              type="button"
              onClick={() => setTabVolume(2)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                tabVolume === 2
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Volume 2 (Lessons 7–12)
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onStartQuickTest}
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Quick 20-MCQ Test
            </button>
            <button
              type="button"
              onClick={() => onOpenAnswers(tabVolume, tabVolume === 1 ? 1 : 7)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>View Answers</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => {
            const saved = progressMap[lesson.id];
            return (
              <div
                key={lesson.id}
                className="p-5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span className="font-mono font-semibold text-slate-700">
                      Lesson {String(lesson.id).padStart(2, '0')}
                    </span>
                    <span>
                      {lesson.questionCount} MCQs
                      {saved ? ` · Best ${saved.bestScore}/${saved.totalQuestions}` : ''}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-base font-bold text-slate-900">
                    {lesson.title}
                  </h2>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => onOpenAnswers(lesson.volume, lesson.id)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                  >
                    Answers
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartLessonTest(lesson.id)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Start MCQ Test</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
