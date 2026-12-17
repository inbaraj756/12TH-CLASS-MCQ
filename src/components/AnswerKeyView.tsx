import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Camera, CheckCircle2, Search, Upload, X } from 'lucide-react';
import { ALL_LESSONS, getLessonsByVolume } from '../data/lessons';
import { VolumeId } from '../types/maths';
import { MathText } from './MathText';
import { recognizeImageOffline } from '../utils/offlineOcr';
import {
  matchOfflineQuestions,
  OfflineMatchResult,
  preprocessImageForOcr,
} from '../utils/offlineQuestionMatcher';

interface AnswerKeyViewProps {
  initialVolume?: VolumeId | 'all';
  initialLessonId?: number | 'all';
  highlightedQuestionIds?: string[];
  focusQuestionId?: string | null;
  onBackHome: () => void;
  onStartLessonTest: (lessonId: number) => void;
  onOpenScanner?: () => void;
  onClearHighlights?: () => void;
}

export const AnswerKeyView: React.FC<AnswerKeyViewProps> = ({
  initialVolume = 1,
  initialLessonId = 1,
  highlightedQuestionIds = [],
  focusQuestionId = null,
  onBackHome,
  onStartLessonTest,
  onOpenScanner,
  onClearHighlights,
}) => {
  const resolvedVol: VolumeId =
    initialVolume === 2 ? 2 : initialVolume === 1 ? 1 : initialLessonId !== 'all' && initialLessonId >= 7 ? 2 : 1;

  const [selectedVolume, setSelectedVolume] = useState<VolumeId>(resolvedVol);
  const [selectedLessonId, setSelectedLessonId] = useState<number>(
    initialLessonId !== 'all' ? initialLessonId : resolvedVol === 1 ? 1 : 7
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [compactMode, setCompactMode] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const questionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [isScanningPhoto, setIsScanningPhoto] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [photoMatches, setPhotoMatches] = useState<OfflineMatchResult[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [activeFocusId, setActiveFocusId] = useState<string | null>(focusQuestionId);

  const allHighlightIds = useMemo(() => {
    const set = new Set<string>(highlightedQuestionIds);
    for (const m of photoMatches) {
      set.add(m.question.id);
    }
    return set;
  }, [highlightedQuestionIds, photoMatches]);

  const highlightQuickList = useMemo(() => {
    if (photoMatches.length > 0) {
      return photoMatches.map((m, idx) => ({
        id: m.question.id,
        lessonId: m.lesson.id,
        volume: m.lesson.volume,
        number: m.question.number,
        orderNo: m.detectedNumber ?? idx + 1,
      }));
    }
    if (highlightedQuestionIds.length === 0) return [];
    const list: Array<{
      id: string;
      lessonId: number;
      volume: VolumeId;
      number: number;
      orderNo: number;
    }> = [];
    highlightedQuestionIds.forEach((qid, idx) => {
      for (const lesson of ALL_LESSONS) {
        const found = lesson.questions.find((q) => q.id === qid);
        if (found) {
          list.push({
            id: found.id,
            lessonId: lesson.id,
            volume: lesson.volume,
            number: found.number,
            orderNo: idx + 1,
          });
          break;
        }
      }
    });
    return list;
  }, [highlightedQuestionIds, photoMatches]);

  useEffect(() => {
    if (!activeFocusId) return;
    const timer = window.setTimeout(() => {
      const target = questionRefs.current[activeFocusId];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [activeFocusId, selectedLessonId, compactMode]);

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

  const handleJumpToQuestion = (volume: VolumeId, lessonId: number, questionId: string) => {
    setSelectedVolume(volume);
    setSelectedLessonId(lessonId);
    setSearchQuery('');
    setActiveFocusId(questionId);
  };

  const handlePhotoUploadCheck = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setPhotoError(null);
    setIsScanningPhoto(true);
    setScanProgress(10);

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = objectUrl;
      });
      const canvas = preprocessImageForOcr(img);
      const text = await recognizeImageOffline(canvas, (pct) => {
        setScanProgress(Math.max(12, Math.min(99, pct)));
      });
      const matched = matchOfflineQuestions(text);
      if (matched.length === 0) {
        setPhotoMatches([]);
        setPhotoError(
          'No exact match found from that photo. Try a clearer image or filter by question text.'
        );
      } else {
        setPhotoMatches(matched);
        const first = matched[0];
        setSelectedVolume(first.lesson.volume);
        setSelectedLessonId(first.lesson.id);
        setSearchQuery('');
        setActiveFocusId(first.question.id);
      }
    } catch {
      setPhotoError('Could not read that image. Please choose a clear question photo.');
    } finally {
      URL.revokeObjectURL(objectUrl);
      setIsScanningPhoto(false);
      setScanProgress(100);
    }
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

      {/* Fast Single-Lesson Filter + Direct Photo Check Header */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">XII Mathematics Answer Block</p>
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

        {/* Direct Photo Check Inside Answer Block */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-slate-900">
              Check Same Question in Answer Block
            </p>
            <p className="text-xs text-slate-500">
              Upload or take a question photo to jump straight to its official answer here.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUploadCheck}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isScanningPhoto}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-50 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isScanningPhoto ? `Checking ${scanProgress}%...` : 'Upload Photo Check'}</span>
            </button>
            {onOpenScanner && (
              <button
                type="button"
                onClick={onOpenScanner}
                disabled={isScanningPhoto}
                className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Take Photo</span>
              </button>
            )}
          </div>
        </div>

        {photoError && (
          <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            {photoError}
          </p>
        )}

        {highlightQuickList.length > 0 && (
          <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-emerald-900 tabular-nums">
                Matched in Answer Block ({highlightQuickList.length}{' '}
                {highlightQuickList.length === 1 ? 'question' : 'questions'})
              </span>
              <button
                type="button"
                onClick={() => {
                  setPhotoMatches([]);
                  setActiveFocusId(null);
                  if (onClearHighlights) onClearHighlights();
                }}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {highlightQuickList.map((item) => {
                const isFocused = activeFocusId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJumpToQuestion(item.volume, item.lessonId, item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
                      isFocused
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    #{item.orderNo} · Lesson {item.lessonId} Q{item.number}
                  </button>
                );
              })}
            </div>
          </div>
        )}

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
            {filteredQuestions.map((q) => {
              const isHighlighted = allHighlightIds.has(q.id);
              return (
                <div
                  key={q.id}
                  ref={(el) => {
                    questionRefs.current[q.id] = el;
                  }}
                  className={`p-3 rounded-lg flex items-center justify-between gap-2 text-xs border ${
                    isHighlighted
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">
                    Q{q.number}
                  </span>
                  <span className="font-semibold text-emerald-700 truncate">
                    [{q.correctIndex + 1}] <MathText text={q.options[q.correctIndex]} />
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredQuestions.map((q) => {
              const isHighlighted = allHighlightIds.has(q.id);
              const isFocused = activeFocusId === q.id;
              return (
                <div
                  key={q.id}
                  ref={(el) => {
                    questionRefs.current[q.id] = el;
                  }}
                  className={`py-5 first:pt-2 last:pb-2 space-y-2.5 transition-colors ${
                    isHighlighted
                      ? `px-4 my-2 rounded-xl border-2 ${
                          isFocused
                            ? 'bg-emerald-50/80 border-emerald-500'
                            : 'bg-emerald-50/40 border-emerald-300'
                        }`
                      : ''
                  }`}
                >
                  {isHighlighted && (
                    <div className="text-xs font-semibold text-emerald-800 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Matched in Answer Block</span>
                    </div>
                  )}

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
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
