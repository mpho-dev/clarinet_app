import { useState, useCallback, useEffect, useMemo } from 'react';
import type { TheoryProgress, TheoryProgressEntry } from '../types';
import { theoryModules } from '../data/theoryCurriculum';

const STORAGE_KEY = 'theoryProgress';

function loadProgress(): TheoryProgress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* ignore */ }
  return { modulesCompleted: 0, entries: [] };
}

function saveProgress(p: TheoryProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch { /* ignore */ }
}

export function useTheoryProgress() {
  const [progress, setProgress] = useState<TheoryProgress>(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const getEntry = useCallback(
    (lessonId: string): TheoryProgressEntry | undefined =>
      progress.entries.find(e => e.lessonId === lessonId),
    [progress.entries]
  );

  const isLessonComplete = useCallback(
    (lessonId: string): boolean => {
      const entry = getEntry(lessonId);
      return entry ? entry.completed : false;
    },
    [getEntry]
  );

  const isModuleComplete = useCallback(
    (moduleLessonIds: string[]): boolean =>
      moduleLessonIds.every(id => isLessonComplete(id)),
    [isLessonComplete]
  );

  const modulesCompleted = useMemo(() => {
    let count = 0;
    for (const mod of theoryModules) {
      const allIds = mod.lessons.map(l => l.id);
      if (allIds.every(id => isLessonComplete(id))) {
        count++;
      }
    }
    return count;
  }, [isLessonComplete]);

  const recordExerciseResult = useCallback(
    (lessonId: string, score: number, total: number) => {
      setProgress(prev => {
        const existing = prev.entries.find(e => e.lessonId === lessonId);
        const pct = total > 0 ? Math.round((score / total) * 100) : 0;
        const completed = pct >= 80;
        const newEntry: TheoryProgressEntry = existing
          ? {
              ...existing,
              completed: existing.completed || completed,
              bestScore: Math.max(existing.bestScore, pct),
              attempts: existing.attempts + 1,
            }
          : {
              lessonId,
              completed,
              bestScore: pct,
              attempts: 1,
            };

        const entries = existing
          ? prev.entries.map(e => (e.lessonId === lessonId ? newEntry : e))
          : [...prev.entries, newEntry];

        return { ...prev, entries };
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress({ modulesCompleted: 0, entries: [] });
  }, []);

  const totalLessonsCompleted = progress.entries.filter(e => e.completed).length;

  return {
    progress: { ...progress, modulesCompleted },
    getEntry,
    isLessonComplete,
    isModuleComplete,
    recordExerciseResult,
    resetProgress,
    totalLessonsCompleted,
  };
}
