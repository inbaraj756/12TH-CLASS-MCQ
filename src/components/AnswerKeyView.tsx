import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Search } from 'lucide-react';
import { ALL_LESSONS, getLessonsByVolume } from '../data/lessons';
import { VolumeId } from '../types/maths';
import { MathText } from './MathText';

interface AnswerKeyViewProps {
  initialVolume?: VolumeId | 'all';
  initialLessonId?: number | 'all';
  onBackHome: () => void;
  onStartLessonTest: (lessonId: number) => void;
}

export const AnswerKeyView: React.FC<AnswerKeyViewProps> = ({
  initialVolume = 1,
  initialLessonId = 1,
  onBackHome,
  onStartLessonTest,
}) => {
  const resolvedVol: VolumeId =
    initialVolume === 2 ? 2 : initialVolume === 1 ? 1 : initialLessonId !== 'all' && initialLessonId >= 7 ? 2 : 1;

  const [selectedVolume, setSelectedVolume] = useState<VolumeId>(resolvedVol);
  const [selectedLessonId, setSelectedLessonId] = useState<number>(
    initialLessonId !== 'all' ? initialLessonId : resolvedVol === 1 ? 1 : 7
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [compactMode, setCompactMode] = useState(false);

  const volumeLessons = useMemo(() => getLessonsByVolume(selectedVolume), [selectedVolume]);
  const activeLesson = useMemo(
    () => ALL_LESSONS.find((l) => l.id === selectedLessonId) || volumeLessons[0],
    [selectedLessonId, volumeLessons]
  );

  const handleVolumeChange = (vol: VolumeId) => {
    setSelectedVolume(vol);
    setSelectedLessonId(vol === 1 ? 1 : 7);
    setSearchQuery('');
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredQuestions = useMemo(() => {
    if (!activeLesson) return [];
    if (!normalizedQuery) return activeLesson.questions;
    return activeLesson.questions.filter(
      (q) =>
        q.prompt.toLowerCase().includes(normalizedQuery) ||
        q.explanation.toLowerCase().includes(normalizedQuery) ||
        q.options.some((o) => o.toLowerCase().includes(normalizedQuery)) ||
        String(q.number) === normalizedQuery
    );
  }, [activeLesson, normalizedQuery]);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setCompactMode(false)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !compactMode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Solutions
          </button>
          <button
            type="button"
            onClick={() => setCompactMode(true)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compactMode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Answer Table
          </button>
        </div>
      </div>

      {/* Fast Single-Lesson Filter Header */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">XII Mathematics Answer Key</p>
            <h1 className="mt-0.5 font-display text-2xl font-bold text-slate-900">
              Volume {selectedVolume} · Lesson {activeLesson.id}
            </h1>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter question..."
              aria-label="Filter questions"
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600 focus:bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => handleVolumeChange(1)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedVolume === 1
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Volume 1 (1–6)
            </button>
            <button
              type="button"
              onClick={() => handleVolumeChange(2)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedVolume === 2
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Volume 2 (7–12)
            </button>
          </div>

          <select
            aria-label="Select lesson"
            value={String(activeLesson.id)}
            onChange={(e) => setSelectedLessonId(Number(e.target.value))}
            className="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-sky-600"
          >
            {volumeLessons.map((l) => (
              <option key={l.id} value={l.id}>
                Lesson {l.id}: {l.title} ({l.questionCount} MCQs)
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Active Lesson Answers (renders only 10-25 items for instant switching) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">{activeLesson.title}</h2>
            <p className="text-xs text-slate-500 tabular-nums">
              Showing {filteredQuestions.length} of {activeLesson.questionCount} questions
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartLessonTest(activeLesson.id)}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Practice Lesson {activeLesson.id}
          </button>
        </div>

        {compactMode ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {filteredQuestions.map((q) => (
              <div
                key={q.id}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between gap-2 text-xs"
              >
                <span className="font-mono font-semibold text-slate-600 tabular-nums">
                  Q{q.number}
                </span>
                <span className="font-semibold text-emerald-700 truncate">
                  [{q.correctIndex + 1}] <MathText text={q.options[q.correctIndex]} />
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredQuestions.map((q) => (
              <div key={q.id} className="py-5 first:pt-1 last:pb-1 space-y-2.5">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-1 shrink-0 tabular-nums">
                    {String(q.number).padStart(2, '0')}.
                  </span>
                  <div className="text-base text-slate-900 leading-relaxed min-w-0 flex-1">
                    <MathText text={q.prompt} />
                  </div>
                </div>

                {q.table && (
                  <div className="pl-7 overflow-x-auto">
                    <table className="min-w-[260px] border border-slate-200 text-xs text-center">
                      <thead className="bg-slate-50">
                        <tr>
                          {q.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="px-3 py-1.5 border border-slate-200 font-semibold">
                              <MathText text={h} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {q.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-1.5 border border-slate-200">
                                <MathText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="pl-7 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      Answer [{q.correctIndex + 1}]: <MathText text={q.options[q.correctIndex]} />
                    </span>
                  </span>
                </div>

                <div className="ml-7 p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Solution: </span>
                  <MathText text={q.explanation} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
