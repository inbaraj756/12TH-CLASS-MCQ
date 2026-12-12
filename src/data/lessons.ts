import { VOLUME_1_LESSONS } from './volume1';
import { VOLUME_2_LESSONS } from './volume2';
import { Lesson, VolumeId } from '../types/maths';

export const ALL_LESSONS: Lesson[] = [...VOLUME_1_LESSONS, ...VOLUME_2_LESSONS];

export function getLessonsByVolume(volume: VolumeId): Lesson[] {
  return ALL_LESSONS.filter((lesson) => lesson.volume === volume);
}

export function getLessonById(id: number): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export const VOLUME_META: Record<
  VolumeId,
  {
    title: string;
    subtitle: string;
    lessonRangeLabel: string;
    totalQuestions: number;
    description: string;
    accentColor: string;
  }
> = {
  1: {
    title: '12th Maths Volume 1',
    subtitle: 'First 6 Lessons · Chapters 1 to 6',
    lessonRangeLabel: 'Lessons 1–6',
    totalQuestions: VOLUME_1_LESSONS.reduce((sum, l) => sum + l.questionCount, 0),
    description:
      'Matrices & Determinants, Complex Numbers, Theory of Equations, Inverse Trigonometry, Analytical Geometry II, and Vector Algebra.',
    accentColor: 'sky'
  },
  2: {
    title: '12th Maths Volume 2',
    subtitle: 'Second 6 Lessons · Chapters 7 to 12',
    lessonRangeLabel: 'Lessons 7–12',
    totalQuestions: VOLUME_2_LESSONS.reduce((sum, l) => sum + l.questionCount, 0),
    description:
      'Differential Calculus, Partial Derivatives, Integration, Ordinary Differential Equations, Probability Distributions, and Discrete Mathematics.',
    accentColor: 'emerald'
  }
};
