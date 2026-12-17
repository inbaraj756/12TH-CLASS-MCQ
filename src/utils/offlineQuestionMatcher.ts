import { ALL_LESSONS } from '../data/lessons';
import { Lesson, Question } from '../types/maths';

export interface OfflineMatchResult {
  question: Question;
  lesson: Lesson;
  score: number;
  detectedNumber?: number;
  confidenceLabel: 'Strong match' | 'Close match' | 'Related match';
}

interface IndexedQuestion {
  question: Question;
  lesson: Lesson;
  normalizedPrompt: string;
  normalizedOptions: string[];
  promptTokens: Set<string>;
  optionTokens: Set<string>;
  numberTokens: Set<string>;
  bigrams: Set<string>;
}

interface QuestionChunk {
  text: string;
  detectedNumber?: number;
}

const STOP_WORDS = new Set([
  'the',
  'is',
  'of',
  'and',
  'or',
  'in',
  'to',
  'for',
  'are',
  'be',
  'if',
  'then',
  'which',
  'one',
  'following',
  'value',
  'values',
  'find',
  'what',
  'equal',
  'such',
  'that',
  'with',
  'any',
  'on',
  'at',
  'by',
  'from',
  'as',
  'an',
  'not',
  'has',
  'have',
  'two',
  'three',
  'all',
]);

function latexToPlainText(input: string): string {
  return input
    .replace(/\$/g, ' ')
    .replace(/\\begin\{[a-zA-Z*]+\}|\\end\{[a-zA-Z*]+\}/g, ' ')
    .replace(/\\left|\\right|\\cdot|\\times/g, ' ')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^}]*)\}/g, 'sqrt $1')
    .replace(/\\vec\{([^}]*)\}|\\hat\{([^}]*)\}|\\overline\{([^}]*)\}|\\bar\{([^}]*)\}/g, '$1$2$3$4')
    .replace(/\\mathbb\{([A-Z])\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}|\\text\{([^}]*)\}|\\mathrm\{([^}]*)\}/g, '$1$2$3')
    .replace(/\\(sin|cos|tan|cot|sec|cosec|log|det|adj|lim|min|max)/g, ' $1 ')
    .replace(/\\(alpha|beta|gamma|theta|lambda|mu|omega|pi|Delta|phi|sigma)/g, ' $1 ')
    .replace(/\\int/g, ' integral ')
    .replace(/\\sum/g, ' sum ')
    .replace(/\\infty/g, ' infinity ')
    .replace(/\\neq/g, ' != ')
    .replace(/\\leq/g, ' <= ')
    .replace(/\\geq/g, ' >= ')
    .replace(/\\equiv/g, ' equiv ')
    .replace(/\\rightarrow|\\to/g, ' -> ')
    .replace(/\\leftrightarrow/g, ' <-> ')
    .replace(/\\lor/g, ' or ')
    .replace(/\\land/g, ' and ')
    .replace(/\\neg/g, ' not ')
    .replace(/\\cup/g, ' union ')
    .replace(/\\in/g, ' in ')
    .replace(/\\circ/g, ' deg ')
    .replace(/[{}^_\\&]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function normalizeTextForMatching(raw: string): string {
  return latexToPlainText(raw)
    .replace(/[“”"'`]/g, '')
    .replace(/\b(\d+)\s*[.)]\s*/g, '$1 ')
    .replace(/\[[1-4]\]|\([1-4]\)/g, ' ')
    .replace(/[^\w\s./+\-=<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTokens(normalized: string): string[] {
  return normalized
    .split(/[\s,;:()[\]{}]+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ''))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function extractNumberTokens(normalized: string): Set<string> {
  const matches = normalized.match(/\d+(?:\.\d+)?/g) || [];
  return new Set(matches);
}

function buildCharBigrams(str: string): Set<string> {
  const compact = str.replace(/\s+/g, '');
  const set = new Set<string>();
  for (let i = 0; i < compact.length - 2; i++) {
    set.add(compact.slice(i, i + 3));
  }
  return set;
}

let cachedIndex: IndexedQuestion[] | null = null;
let tokenDocFreq: Map<string, number> | null = null;

function getSearchIndex(): { items: IndexedQuestion[]; df: Map<string, number> } {
  if (cachedIndex && tokenDocFreq) {
    return { items: cachedIndex, df: tokenDocFreq };
  }

  const items: IndexedQuestion[] = [];
  const df = new Map<string, number>();

  for (const lesson of ALL_LESSONS) {
    for (const question of lesson.questions) {
      const normalizedPrompt = normalizeTextForMatching(question.prompt);
      const normalizedOptions = question.options.map((opt) => normalizeTextForMatching(opt));
      const promptTokens = new Set(extractTokens(normalizedPrompt));
      const optionTokens = new Set(normalizedOptions.flatMap((o) => extractTokens(o)));
      const numberTokens = extractNumberTokens(
        `${normalizedPrompt} ${normalizedOptions.join(' ')}`
      );
      const bigrams = buildCharBigrams(normalizedPrompt);

      const combined = new Set([...promptTokens, ...optionTokens]);
      for (const tok of combined) {
        df.set(tok, (df.get(tok) || 0) + 1);
      }

      items.push({
        question,
        lesson,
        normalizedPrompt,
        normalizedOptions,
        promptTokens,
        optionTokens,
        numberTokens,
        bigrams,
      });
    }
  }

  cachedIndex = items;
  tokenDocFreq = df;
  return { items, df };
}

/**
 * Enhances uploaded images and camera photos of printed question papers for crisp offline OCR.
 */
export function preprocessImageForOcr(
  source: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement
): HTMLCanvasElement {
  const rawWidth =
    source instanceof HTMLVideoElement
      ? source.videoWidth
      : source instanceof HTMLImageElement
        ? source.naturalWidth || source.width
        : source.width;
  const rawHeight =
    source instanceof HTMLVideoElement
      ? source.videoHeight
      : source instanceof HTMLImageElement
        ? source.naturalHeight || source.height
        : source.height;

  const maxDim = 2200;
  const scale =
    rawWidth > 0 && rawHeight > 0 ? Math.min(1, maxDim / Math.max(rawWidth, rawHeight)) : 1;
  const width = Math.max(1, Math.round(rawWidth * scale));
  const height = Math.max(1, Math.round(rawHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return canvas;

  ctx.drawImage(source, 0, 0, width, height);

  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  let lumSum = 0;
  const step = 16;
  let lumCount = 0;
  for (let i = 0; i < data.length; i += 4 * step) {
    lumSum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    lumCount += 1;
  }
  const midPoint = lumCount > 0 ? Math.max(95, Math.min(165, (lumSum / lumCount) * 0.72)) : 128;

  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const contrasted = Math.min(255, Math.max(0, (gray - midPoint) * 1.4 + 135));
    data[i] = contrasted;
    data[i + 1] = contrasted;
    data[i + 2] = contrasted;
  }
  ctx.putImageData(imgData, 0, 0);
  return canvas;
}

function scoreSingleQuery(
  rawQuery: string,
  lessonFilter: number | 'all',
  minScore: number,
  detectedNumber?: number
): OfflineMatchResult[] {
  const normalizedQuery = normalizeTextForMatching(rawQuery);
  if (!normalizedQuery || normalizedQuery.length < 2) {
    return [];
  }

  const { items, df } = getSearchIndex();
  const totalDocs = items.length;
  const queryTokens = extractTokens(normalizedQuery);
  const queryNumbers = extractNumberTokens(normalizedQuery);
  const queryBigrams = buildCharBigrams(normalizedQuery);

  const qNumMatch = rawQuery.match(/^\s*(?:Q(?:uestion)?\.?\s*)?(\d{1,2})\s*\./i);
  const hintedQuestionNumber = detectedNumber ?? (qNumMatch ? Number(qNumMatch[1]) : undefined);

  const scored: OfflineMatchResult[] = [];

  for (const item of items) {
    if (lessonFilter !== 'all' && item.lesson.id !== lessonFilter) {
      continue;
    }

    let score = 0;

    if (
      normalizedQuery.length >= 10 &&
      (item.normalizedPrompt.includes(normalizedQuery) ||
        normalizedQuery.includes(item.normalizedPrompt))
    ) {
      score += 45;
    }

    for (const tok of queryTokens) {
      const idf = Math.log((totalDocs + 1) / ((df.get(tok) || 1) + 0.5)) + 1;
      if (item.promptTokens.has(tok)) {
        score += 4.2 * idf;
      } else if (item.optionTokens.has(tok)) {
        score += 2.2 * idf;
      }
    }

    for (const num of queryNumbers) {
      if (item.numberTokens.has(num)) {
        score += num.length >= 2 ? 4.5 : 1.4;
      }
    }

    if (queryBigrams.size > 0 && item.bigrams.size > 0) {
      let trigramHits = 0;
      for (const bg of item.bigrams) {
        if (queryBigrams.has(bg)) {
          trigramHits += 1;
        }
      }
      const overlapRatio = trigramHits / Math.max(12, Math.min(queryBigrams.size, item.bigrams.size));
      score += overlapRatio * 28;
    }

    if (hintedQuestionNumber && item.question.number === hintedQuestionNumber && score > 6) {
      score += 3.5;
    }

    if (score >= minScore) {
      const confidenceLabel: OfflineMatchResult['confidenceLabel'] =
        score >= 25 ? 'Strong match' : score >= 14 ? 'Close match' : 'Related match';
      scored.push({
        question: item.question,
        lesson: item.lesson,
        score,
        detectedNumber: hintedQuestionNumber,
        confidenceLabel,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

/**
 * Splits multi-question paper OCR text on real line-start question numbers ("1.", "2.", "3.", ...),
 * while ignoring MCQ option markers like "(1)", "[2]", "(3)", "(4)" so questions 3, 4, 5, 6 never collapse.
 */
function splitIntoQuestionChunks(rawText: string): QuestionChunk[] {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const chunks: QuestionChunk[] = [];
  let currentLines: string[] = [];
  let currentNumber: number | undefined;

  // Matches line-start question headings like "1. If...", "Q12. The...", "14) Find..."
  // Deliberately excludes "(1) ..." or "[1] ..." option labels at line start.
  const lineStartQuestionRegex = /^\s*(?:Q(?:uestion)?\.?\s*)?(\d{1,2})\s*\.\s*(.+)$/i;
  const lineStartParenQuestionRegex = /^\s*Q(?:uestion)?\.?\s*(\d{1,2})\s*\)\s*(.+)$/i;

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    const matchDot = trimmedLine.match(lineStartQuestionRegex);
    const matchParen = !matchDot ? trimmedLine.match(lineStartParenQuestionRegex) : null;
    const match = matchDot || matchParen;

    if (match) {
      const qNum = Number(match[1]);
      if (qNum >= 1 && qNum <= 30) {
        if (currentLines.length > 0) {
          chunks.push({
            text: currentLines.join(' ').trim(),
            detectedNumber: currentNumber,
          });
        }
        currentNumber = qNum;
        currentLines = [trimmedLine];
        continue;
      }
    }

    currentLines.push(trimmedLine);
  }

  if (currentLines.length > 0) {
    chunks.push({
      text: currentLines.join(' ').trim(),
      detectedNumber: currentNumber,
    });
  }

  if (chunks.length > 1) {
    return chunks.filter((c) => c.text.length >= 6);
  }

  // Fallback for blank-line separated blocks
  const byParagraph = rawText
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((c) => c.trim())
    .filter((c) => c.length >= 8);

  if (byParagraph.length > 1) {
    return byParagraph.map((text) => ({ text }));
  }

  return [{ text: rawText.trim(), detectedNumber: currentNumber }];
}

/**
 * Custom number-range lookup (e.g., "1-6" or "1, 2, 3, 4" or "1234") within a lesson or all lessons.
 */
export function parseCustomNumberFilter(input: string): number[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  const nums = new Set<number>();
  const parts = trimmed.split(/[\s,;]+/).filter(Boolean);

  for (const part of parts) {
    const rangeMatch = part.match(/^(\d{1,2})\s*[-–]\s*(\d{1,2})$/);
    if (rangeMatch) {
      const start = Math.max(1, Math.min(25, Number(rangeMatch[1])));
      const end = Math.max(1, Math.min(25, Number(rangeMatch[2])));
      const lo = Math.min(start, end);
      const hi = Math.max(start, end);
      for (let n = lo; n <= hi; n++) {
        nums.add(n);
      }
      continue;
    }

    if (/^\d{1,2}$/.test(part)) {
      const val = Number(part);
      if (val >= 1 && val <= 25) {
        nums.add(val);
      }
    }
  }

  return Array.from(nums).sort((a, b) => a - b);
}

export function findByCustomNumbers(
  numberFilterInput: string,
  lessonFilter: number | 'all'
): OfflineMatchResult[] {
  const targetNumbers = parseCustomNumberFilter(numberFilterInput);
  if (targetNumbers.length === 0) return [];

  const targetSet = new Set(targetNumbers);
  const lessons =
    lessonFilter === 'all'
      ? ALL_LESSONS
      : ALL_LESSONS.filter((l) => l.id === lessonFilter);

  const results: OfflineMatchResult[] = [];
  for (const lesson of lessons) {
    for (const question of lesson.questions) {
      if (targetSet.has(question.number)) {
        results.push({
          question,
          lesson,
          score: 100,
          detectedNumber: question.number,
          confidenceLabel: 'Strong match',
        });
      }
    }
  }

  results.sort((a, b) => {
    if (a.lesson.id !== b.lesson.id) return a.lesson.id - b.lesson.id;
    return a.question.number - b.question.number;
  });
  return results.slice(0, 30);
}

export function matchOfflineQuestions(
  rawQuery: string,
  lessonFilter: number | 'all' = 'all'
): OfflineMatchResult[] {
  const trimmed = rawQuery.trim();
  if (!trimmed || trimmed.length < 2) {
    return [];
  }

  const chunks = splitIntoQuestionChunks(trimmed);

  // Single question or keyword search
  if (chunks.length <= 1) {
    return scoreSingleQuery(trimmed, lessonFilter, 5.5, chunks[0]?.detectedNumber).slice(0, 8);
  }

  // Multi-question page: match each numbered question cleanly and preserve sequential order (1, 2, 3, 4, 5, 6...)
  const matched: OfflineMatchResult[] = [];
  const seenIds = new Set<string>();

  for (const chunk of chunks) {
    const chunkHits = scoreSingleQuery(chunk.text, lessonFilter, 5.0, chunk.detectedNumber);
    const best = chunkHits.find((hit) => !seenIds.has(hit.question.id)) || chunkHits[0];
    if (best && !seenIds.has(best.question.id)) {
      seenIds.add(best.question.id);
      matched.push({
        ...best,
        detectedNumber: chunk.detectedNumber ?? best.question.number,
      });
    }
  }

  // Keep clean ascending numerical order when question numbers are present (e.g. 1, 2, 3, 4, 5, 6...)
  matched.sort((a, b) => {
    const numA = a.detectedNumber ?? a.question.number;
    const numB = b.detectedNumber ?? b.question.number;
    if (numA !== numB) return numA - numB;
    return a.lesson.id - b.lesson.id;
  });

  return matched.slice(0, 30);
}
