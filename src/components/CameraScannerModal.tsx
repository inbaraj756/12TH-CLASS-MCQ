import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  RefreshCw,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { ALL_LESSONS } from '../data/lessons';
import { MathText } from './MathText';
import { recognizeImageOffline } from '../utils/offlineOcr';
import {
  findByCustomNumbers,
  matchOfflineQuestions,
  OfflineMatchResult,
  preprocessImageForOcr,
} from '../utils/offlineQuestionMatcher';

export type ScanSubject = 'Maths' | 'Physics' | 'Chemistry';

interface CameraScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckInAnswerBlock: (
    lessonId: number,
    matchedQuestionIds: string[],
    focusQuestionId: string
  ) => void;
}

export const CameraScannerModal: React.FC<CameraScannerModalProps> = ({
  isOpen,
  onClose,
  onCheckInAnswerBlock,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [subject, setSubject] = useState<ScanSubject>('Maths');
  const [lessonFilter, setLessonFilter] = useState<number | 'all'>('all');
  const [customNumbers, setCustomNumbers] = useState('');
  const [resultLayout, setResultLayout] = useState<'full' | 'compact'>('full');
  const [cameraState, setCameraState] = useState<'idle' | 'starting' | 'ready' | 'denied' | 'captured'>(
    'idle'
  );
  const [cameraMessage, setCameraMessage] = useState<string | null>(null);
  const [capturedPreviewUrl, setCapturedPreviewUrl] = useState<string | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [extractedText, setExtractedText] = useState('');

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    stopCameraStream();
    setCapturedPreviewUrl(null);
    setCameraMessage(null);
    setCameraState('starting');

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraState('denied');
      setCameraMessage('Camera access is not available in this browser. Upload an image instead.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraState('ready');
    } catch {
      setCameraState('denied');
      setCameraMessage(
        'Camera permission was blocked or unavailable. Allow camera permission in browser settings, or upload a photo.'
      );
    }
  }, [stopCameraStream]);

  useEffect(() => {
    if (!isOpen) {
      stopCameraStream();
      setCameraState('idle');
      return;
    }
    return () => {
      stopCameraStream();
    };
  }, [isOpen, stopCameraStream]);

  const matches: OfflineMatchResult[] = useMemo(() => {
    if (subject !== 'Maths') return [];
    if (extractedText.trim().length >= 2) {
      return matchOfflineQuestions(extractedText, lessonFilter);
    }
    if (customNumbers.trim().length >= 1) {
      return findByCustomNumbers(customNumbers, lessonFilter);
    }
    return [];
  }, [customNumbers, extractedText, lessonFilter, subject]);

  const runOcrOnCanvas = async (canvas: HTMLCanvasElement) => {
    setIsScanning(true);
    setScanProgress(8);
    try {
      const text = await recognizeImageOffline(canvas, (pct) => {
        setScanProgress(Math.max(10, Math.min(99, pct)));
      });
      setExtractedText(text);
    } catch {
      setCameraMessage('Could not read text from this image. Try a clearer image or use Custom Find below.');
    } finally {
      setIsScanning(false);
      setScanProgress(100);
    }
  };

  const handleCapturePhoto = async () => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return;

    const processedCanvas = preprocessImageForOcr(video);
    const previewUrl = processedCanvas.toDataURL('image/jpeg', 0.85);
    setCapturedPreviewUrl(previewUrl);
    setCameraState('captured');
    stopCameraStream();

    await runOcrOnCanvas(processedCanvas);
  };

  const handleUploadPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    stopCameraStream();
    setCameraMessage(null);

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = objectUrl;
      });
      const processedCanvas = preprocessImageForOcr(img);
      setCapturedPreviewUrl(processedCanvas.toDataURL('image/jpeg', 0.85));
      setCameraState('captured');
      await runOcrOnCanvas(processedCanvas);
    } catch {
      setCameraMessage('Could not open that image file. Please select a clear photo.');
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  if (!isOpen) return null;

  const subjects: ScanSubject[] = ['Maths', 'Physics', 'Chemistry'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="scanner-modal-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              Upload &amp; Scan Question Paper (Offline)
            </h2>
            <p className="text-xs text-slate-500">
              First upload a question image or open camera, then view all numbered answers (1, 2, 3, 4...) in order offline.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCameraStream();
              onClose();
            }}
            aria-label="Close scanner"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Subject Options: Maths / Physics / Chemistry */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {subjects.map((item) => {
                const active = subject === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSubject(item)}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-slate-500">
              {subject === 'Maths'
                ? '250 Class XII Maths MCQs ready offline'
                : `Offline OCR enabled · ${subject} answer bank not bundled yet`}
            </span>
          </div>

          {subject !== 'Maths' && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-amber-900">
              <span>
                Offline one-word answers are currently bundled for Class XII Maths (Volumes 1 &amp; 2). Switch to Maths to upload or scan Maths questions offline.
              </span>
              <button
                type="button"
                onClick={() => setSubject('Maths')}
                className="px-3 py-1.5 font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
              >
                Switch to Maths
              </button>
            </div>
          )}

          {/* First Action Row: Upload Image First + Open Camera */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUploadPhoto}
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isScanning}
              className="px-5 py-3.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-50 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Upload {subject} Question Image</span>
            </button>

            {cameraState === 'ready' ? (
              <button
                type="button"
                onClick={handleCapturePhoto}
                disabled={isScanning}
                className="px-5 py-3.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Click Photo &amp; Solve</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={startCamera}
                disabled={isScanning}
                className="px-5 py-3.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>{cameraState === 'captured' ? 'Retake with Camera' : 'Open Camera'}</span>
              </button>
            )}
          </div>

          {/* Live Camera Preview or Uploaded Image Preview */}
          {(cameraState === 'starting' || cameraState === 'ready' || cameraState === 'denied' || (cameraState === 'captured' && capturedPreviewUrl)) && (
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-200 relative">
              {cameraState === 'captured' && capturedPreviewUrl ? (
                <img
                  src={capturedPreviewUrl}
                  alt="Uploaded question paper preview"
                  className="w-full max-h-60 object-contain mx-auto bg-slate-900"
                />
              ) : cameraState === 'denied' ? (
                <div className="p-6 text-center text-slate-200 space-y-3">
                  <Camera className="w-7 h-7 mx-auto text-slate-400" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-medium">{cameraMessage}</p>
                  <button
                    type="button"
                    onClick={startCamera}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry Camera</span>
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    autoPlay
                    className="w-full max-h-64 object-cover bg-slate-950"
                  />
                  {cameraState === 'starting' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/75 text-white text-xs font-medium">
                      Opening camera...
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Offline OCR Progress */}
          {isScanning && (
            <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-sky-900 tabular-nums">
                <span>Reading question paper offline...</span>
                <span>{scanProgress}%</span>
              </div>
              <div className="w-full h-2 bg-sky-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-600 transition-all duration-150"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Custom Find & Ordered Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="space-y-1">
              <label htmlFor="scanner-lesson-select" className="block text-xs font-semibold text-slate-700">
                Lesson Filter
              </label>
              <select
                id="scanner-lesson-select"
                value={lessonFilter}
                onChange={(e) => {
                  const val = e.target.value;
                  setLessonFilter(val === 'all' ? 'all' : Number(val));
                }}
                className="w-full px-3 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              >
                <option value="all">All 12 Lessons</option>
                {ALL_LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Lesson {l.id}: {l.shortTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="custom-q-numbers" className="block text-xs font-semibold text-slate-700">
                Custom Find by Numbers (e.g. 1-6 or 1, 2, 3, 4)
              </label>
              <input
                id="custom-q-numbers"
                type="text"
                value={customNumbers}
                onChange={(e) => setCustomNumbers(e.target.value)}
                placeholder="e.g. 1-6 or 3, 4, 5, 6"
                className="w-full px-3 py-2 text-xs font-mono tabular-nums text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          {/* Scanned Text / Keyword Refine */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="offline-question-search"
                className="text-xs font-semibold text-slate-700"
              >
                Scanned Question Text / Keywords
              </label>
              {extractedText && (
                <button
                  type="button"
                  onClick={() => setExtractedText('')}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  Clear Text
                </button>
              )}
            </div>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none"
                aria-hidden="true"
              />
              <textarea
                id="offline-question-search"
                rows={3}
                value={extractedText}
                onChange={(e) => setExtractedText(e.target.value)}
                placeholder="Scanned text appears here after uploading an image — or type words from any Maths MCQ..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white resize-y"
              />
            </div>
          </div>

          {/* Ordered & Un-collapsed Matched Answers */}
          {subject === 'Maths' && matches.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-bold text-slate-900 tabular-nums">
                    {matches.length} Ordered {matches.length === 1 ? 'Answer' : 'Answers'} Ready
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onCheckInAnswerBlock(
                        matches[0].lesson.id,
                        matches.map((m) => m.question.id),
                        matches[0].question.id
                      )
                    }
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Check in Answer Block
                  </button>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setResultLayout('full')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      resultLayout === 'full'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Full Solutions
                  </button>
                  <button
                    type="button"
                    onClick={() => setResultLayout('compact')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      resultLayout === 'compact'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All Answers List
                  </button>
                </div>
              </div>

              {resultLayout === 'compact' ? (
                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {matches.map((item, idx) => {
                    const correctOpt = item.question.options[item.question.correctIndex];
                    const orderNo = item.detectedNumber ?? idx + 1;
                    return (
                      <div key={item.question.id} className="p-3.5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                          <span className="font-semibold text-slate-900">
                            #{orderNo} · Lesson {item.lesson.id} (Q{item.question.number})
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-emerald-700 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Option [{item.question.correctIndex + 1}]</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onCheckInAnswerBlock(
                                  item.lesson.id,
                                  matches.map((m) => m.question.id),
                                  item.question.id
                                )
                              }
                              className="text-sky-700 font-semibold hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Check in Answer Block
                            </button>
                          </div>
                        </div>
                        <div className="text-sm text-slate-900">
                          <MathText text={item.question.prompt} />
                        </div>
                        <div className="text-sm font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                          Answer [{item.question.correctIndex + 1}]: <MathText text={correctOpt} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-4">
                  {matches.map((item, idx) => {
                    const orderNo = item.detectedNumber ?? idx + 1;
                    return (
                      <div
                        key={item.question.id}
                        className="p-5 bg-emerald-50/40 border border-emerald-200 rounded-xl space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-900 tabular-nums">
                            #{orderNo} · Lesson {item.lesson.id} ({item.lesson.shortTitle}) · Q
                            {item.question.number}
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{item.confidenceLabel}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onCheckInAnswerBlock(
                                  item.lesson.id,
                                  matches.map((m) => m.question.id),
                                  item.question.id
                                )
                              }
                              className="px-2.5 py-1 text-xs font-semibold text-sky-800 bg-white border border-sky-200 hover:bg-sky-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Check in Answer Block
                            </button>
                          </div>
                        </div>

                        <div className="text-base font-medium text-slate-900 leading-relaxed">
                          <MathText text={item.question.prompt} />
                        </div>

                        {item.question.table && (
                          <div className="overflow-x-auto">
                            <table className="min-w-[260px] text-xs border border-slate-200 bg-white rounded-lg">
                              <tbody>
                                <tr className="border-b border-slate-200 bg-slate-50">
                                  {item.question.table.headers.map((h, i) => (
                                    <th key={i} className="px-3 py-1.5 font-semibold text-slate-700">
                                      <MathText text={h} />
                                    </th>
                                  ))}
                                </tr>
                                {item.question.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="border-b last:border-b-0 border-slate-100">
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className="px-3 py-1.5 text-center text-slate-800"
                                      >
                                        <MathText text={cell} />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.question.options.map((opt, oIdx) => {
                            const isCorrect = oIdx === item.question.correctIndex;
                            return (
                              <div
                                key={oIdx}
                                className={`p-3 rounded-lg border text-sm flex items-center justify-between gap-2 ${
                                  isCorrect
                                    ? 'bg-emerald-100/80 border-emerald-400 text-emerald-950 font-semibold'
                                    : 'bg-white border-slate-200 text-slate-700'
                                }`}
                              >
                                <div className="flex items-start gap-2 min-w-0">
                                  <span className="font-mono text-xs pt-0.5 shrink-0">[{oIdx + 1}]</span>
                                  <div className="min-w-0">
                                    <MathText text={opt} />
                                  </div>
                                </div>
                                {isCorrect && (
                                  <span className="text-[11px] font-bold text-emerald-800 shrink-0">
                                    Answer
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="pt-3 border-t border-emerald-200/80 text-sm text-slate-700 leading-relaxed">
                          <span className="font-semibold text-slate-900">Solution: </span>
                          <MathText text={item.question.explanation} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {subject === 'Maths' &&
            !isScanning &&
            (extractedText.trim().length >= 3 || customNumbers.trim().length >= 1) &&
            matches.length === 0 && (
              <p className="text-xs text-slate-600 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                No matching book-back Maths questions found. Try adjusting the Lesson Filter, Custom Find numbers, or keywords.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
