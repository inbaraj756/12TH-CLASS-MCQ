import React, { memo, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Lightbulb,
  PenTool,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Question, TestMode } from '../types/maths';
import { MathText } from './MathText';
import { ScratchPad } from './ScratchPad';

interface QuizWorkspaceProps {
  title: string;
  subtitle: string;
  questions: Question[];
  onExit: () => void;
  onComplete: (answers: Record<string, number>, score: number) => void;
  onOpenAnswers: () => void;
}

const QuizTimer: React.FC<{ stopped: boolean }> = memo(({ stopped }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (stopped) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [stopped]);

  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-slate-600 tabular-nums bg-white border border-slate-200 px-3 py-2 rounded-lg">
      <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
      <span>{`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`}</span>
    </div>
  );
});

QuizTimer.displayName = 'QuizTimer';

function extractFirstHintStep(explanation: string): string {
  const match = explanation.match(/^(.{18,}?\.)\s+/);
  if (match && match[1].length < explanation.length - 10) {
    return match[1];
  }
  return 'Recall the core formula from this chapter and apply it step by step.';
}

export const QuizWorkspace: React.FC<QuizWorkspaceProps> = ({
  title,
  subtitle,
  questions,
  onExit,
  onComplete,
  onOpenAnswers,
}) => {
  const [mode, setMode] = useState<TestMode>('practice');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(selectedAnswers).length;

  const score = useMemo(() => {
    return questions.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [questions, selectedAnswers]);

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    if (mode === 'practice' && selectedAnswers[currentQuestion.id] !== undefined) {
      return;
    }
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleSubmitTest = () => {
    setIsSubmitted(true);
    onComplete(selectedAnswers, score);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setRevealedHints({});
    setCurrentIndex(0);
    setIsSubmitted(false);
  };

  const handleModeSwitch = (nextMode: TestMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    handleReset();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        handleSelectOption(Number(e.key) - 1);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const chosenOption = selectedAnswers[currentQuestion.id];
  const isHintShown = Boolean(revealedHints[currentQuestion.id]);
  const revealFeedback = isSubmitted || (mode === 'practice' && chosenOption !== undefined);

  if (isSubmitted) {
    const accuracy = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Retake</span>
            </button>
            <button
              type="button"
              onClick={onOpenAnswers}
              className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Answer Key</span>
            </button>
          </div>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-slate-500">{subtitle}</p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {title} — Results
              </h1>
            </div>
            <div className="text-left sm:text-right tabular-nums">
              <div className="font-display text-3xl font-bold text-sky-700">
                {score} / {questions.length}
              </div>
              <div className="text-xs font-medium text-slate-500">{accuracy}% Accuracy</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <div className="text-xs font-medium text-emerald-800">Correct</div>
              <div className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
                {score}
              </div>
            </div>
            <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-xl">
              <div className="text-xs font-medium text-rose-800">Incorrect</div>
              <div className="mt-1 font-display text-2xl font-bold text-rose-700 tabular-nums">
                {answeredCount - score}
              </div>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-xs font-medium text-slate-600">Skipped</div>
              <div className="mt-1 font-display text-2xl font-bold text-slate-800 tabular-nums">
                {questions.length - answeredCount}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Answers &amp; Solutions</h2>
          {questions.map((q, idx) => {
            const picked = selectedAnswers[q.id];
            const isCorrect = picked === q.correctIndex;
            const isSkipped = picked === undefined;

            return (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-slate-600 tabular-nums">
                    Question {idx + 1} · Lesson {q.lessonId}
                  </span>
                  {isSkipped ? (
                    <span className="font-semibold text-slate-500">Skipped</span>
                  ) : isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Correct</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Incorrect</span>
                    </span>
                  )}
                </div>

                <div className="text-base text-slate-900 leading-relaxed">
                  <MathText text={q.prompt} />
                </div>

                <div className="text-sm font-semibold text-emerald-700">
                  Correct Option [{q.correctIndex + 1}]:{' '}
                  <MathText text={q.options[q.correctIndex]} />
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Solution: </span>
                  <MathText text={q.explanation} />
                </div>
              </article>
            );
          })}
        </section>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Clean Uncluttered Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate">
              {title}
            </h1>
            <p className="text-xs text-slate-500 truncate">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => handleModeSwitch('practice')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'practice'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Practice
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('exam')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'exam'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Exam
            </button>
          </div>

          <QuizTimer stopped={isSubmitted} />
        </div>
      </div>

      {/* Main Solve Stage + Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
              Question {currentIndex + 1} of {questions.length}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowScratchpad((s) => !s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  showScratchpad
                    ? 'bg-sky-50 border-sky-300 text-sky-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Rough Pad</span>
              </button>

              <button
                type="button"
                onClick={onOpenAnswers}
                className="px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Answers</span>
              </button>
            </div>
          </div>

          {/* Question Prompt */}
          <div className="text-base sm:text-lg text-slate-900 leading-relaxed font-medium">
            <MathText text={currentQuestion.prompt} />
          </div>

          {currentQuestion.table && (
            <div className="overflow-x-auto">
              <table className="min-w-[300px] border border-slate-200 text-sm text-center">
                <thead className="bg-slate-50">
                  <tr>
                    {currentQuestion.table.headers.map((header, idx) => (
                      <th key={idx} className="px-4 py-2 border border-slate-200 font-semibold">
                        <MathText text={header} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentQuestion.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-2 border border-slate-200">
                          <MathText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 4 Clean Option Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = chosenOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let buttonStyle =
                'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
              let stateLabel: React.ReactNode = null;

              if (revealFeedback) {
                if (isCorrect) {
                  buttonStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                  stateLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Correct</span>
                    </span>
                  );
                } else if (isSelected && !isCorrect) {
                  buttonStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                  stateLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Incorrect</span>
                    </span>
                  );
                } else {
                  buttonStyle = 'bg-slate-50/60 border-slate-200 text-slate-500';
                }
              } else if (isSelected) {
                buttonStyle = 'bg-sky-50 border-sky-600 text-sky-950 font-medium';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`min-h-[54px] px-4 py-3 border rounded-xl text-left transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${buttonStyle}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-semibold px-2 py-1 rounded bg-slate-100 text-slate-700 shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="text-sm sm:text-base min-w-0 break-words">
                      <MathText text={option} />
                    </div>
                  </div>
                  {stateLabel}
                </button>
              );
            })}
          </div>

          {/* Hint before answering, or Solution after answering */}
          {!revealFeedback ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  setRevealedHints((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHintShown ? 'Hide Hint' : 'Need a Hint?'}</span>
              </button>

              {isHintShown && (
                <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl text-sm text-amber-950 leading-relaxed">
                  <MathText text={extractFirstHintStep(currentQuestion.explanation)} />
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="text-xs font-semibold text-slate-900">
                Answer: Option [{currentQuestion.correctIndex + 1}]
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                <MathText text={currentQuestion.explanation} />
              </p>
            </div>
          )}

          {showScratchpad && <ScratchPad questionKey={currentQuestion.id} />}

          {/* Previous / Next Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Finish &amp; View Answers
              </button>
            )}
          </div>
        </section>

        {/* Right / Question Palette */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
              <span>Answered</span>
              <span>
                {answeredCount} / {questions.length}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600"
                style={{
                  width: `${questions.length > 0 ? (answeredCount / questions.length) * 100 : 0}%`,
                }}
              />
            </div>

            {mode === 'practice' && (
              <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums pt-1">
                <span>Score</span>
                <span className="font-semibold text-emerald-700">
                  {score} / {answeredCount || 0}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-5 gap-2 max-h-[280px] overflow-y-auto pr-1 pt-2 border-t border-slate-100">
            {questions.map((q, idx) => {
              const picked = selectedAnswers[q.id];
              const isCurrent = idx === currentIndex;
              let cellClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

              if (picked !== undefined) {
                if (mode === 'practice') {
                  cellClass =
                    picked === q.correctIndex
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold'
                      : 'bg-rose-50 border-rose-300 text-rose-800 font-semibold';
                } else {
                  cellClass = 'bg-sky-50 border-sky-300 text-sky-800 font-semibold';
                }
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 border rounded-lg text-xs font-mono tabular-nums transition-colors cursor-pointer ${cellClass} ${
                    isCurrent ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleSubmitTest}
            className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Submit &amp; View Answers
          </button>
        </aside>
      </div>
    </main>
  );
};
