import type { TutorialLevel } from '../types';
import tutorialsData from '../data/tutorials.json';
import type { TutorialsData, TutorialCategory } from '../types';

const data = tutorialsData as TutorialsData;

export function getTutorialsData(): TutorialsData {
  return data;
}

export function getTutorialsByLevel(level: TutorialLevel): TutorialCategory {
  return data[level];
}

export const tutorialLevels: { id: TutorialLevel; label: string }[] = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];