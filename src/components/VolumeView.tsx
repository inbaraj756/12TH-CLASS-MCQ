import React from 'react';
import { ArrowLeft, ArrowRight, FileText, Play } from 'lucide-react';
import { SavedLessonProgress, VolumeId } from '../types/maths';
import { getLessonsByVolume, VOLUME_META } from '../data/lessons';

interface VolumeViewProps {
  volume: VolumeId;
  progressMap: Record<number, SavedLessonProgress>;
  onSwitchVolume: (volume: VolumeId) => void;
  onBackHome: () => void;
  onStartLessonTest: (lessonId: number) => void;
  onStartVolumeTest: (volume: VolumeId, count?: number) => void;
  onOpenAnswers: (volume: VolumeId, lessonId?: number) => void;
}

export const VolumeView: React.FC<VolumeViewProps> = ({
  volume,
  progressMap,
  onSwitchVolume,
  onBackHome,
  onStartLessonTest,
  onStartVolumeTest,
  onOpenAnswers,
}) => {
  const lessons = getLessonsByVolume(volume);
  const meta = VOLUME_META[volume];
  const isVol1 = volume === 1;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        {/* Segmented Volume Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => onSwitchVolume(1)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              volume === 1
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Volume 1 (Lessons 1–6)
          </button>
          <button
            type="button"
            onClick={() => onSwitchVolume(2)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              volume === 2
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Volume 2 (Lessons 7–12)
          </button>
        </div>
      </div>

      {/* Volume Header Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span className={isVol1 ? 'font-semibold text-sky-700' : 'font-semibold text-emerald-700'}>
              {meta.lessonRangeLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>6 Chapters</span>
            <span aria-hidden="true">·</span>
            <span>{meta.totalQuestions} Book-Back MCQs</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
            {meta.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{meta.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAnswers(volume)}
            className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>View Answers</span>
          </button>
          <button
            type="button"
            onClick={() => onStartVolumeTest(volume, 25)}
            className="px-4 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            25-MCQ Mock Test
          </button>
          <button
            type="button"
            onClick={() => onStartVolumeTest(volume)}
            className={`px-4 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2 ${
              isVol1 ? 'bg-sky-600 hover:bg-sky-700' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>Full {meta.totalQuestions}-MCQ Test</span>
          </button>
        </div>
      </section>

      {/* 6 Lesson Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {lessons.map((lesson) => {
          const saved = progressMap[lesson.id];
          return (
            <article
              key={lesson.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span className="font-mono font-semibold text-slate-700">
                    Lesson {String(lesson.id).padStart(2, '0')}
                  </span>
                  <span>{lesson.questionCount} Questions</span>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                  {lesson.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{lesson.summary}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                {saved && (
                  <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                    <span>Best Score</span>
                    <span className="font-semibold text-emerald-700">
                      {saved.bestScore} / {saved.totalQuestions} (
                      {Math.round((saved.bestScore / saved.totalQuestions) * 100)}%)
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenAnswers(volume, lesson.id)}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Answers
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartLessonTest(lesson.id)}
                    className="flex-1 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Start MCQ Test</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};
