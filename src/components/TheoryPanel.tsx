import { useState } from 'react';
import { theoryModules } from '../data/theoryCurriculum';
import { useTheoryProgress } from '../hooks/useTheoryProgress';
import { TheoryLessonView } from './TheoryLesson';
import type { TheoryModule } from '../types';

export function TheoryPanel() {
  const progress = useTheoryProgress();
  const [selectedModule, setSelectedModule] = useState<TheoryModule | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const handleLessonComplete = (lessonId: string, score: number, total: number) => {
    progress.recordExerciseResult(lessonId, score, total);
    setSelectedLessonId(null);
  };

  if (selectedLessonId && selectedModule) {
    const lesson = selectedModule.lessons.find(l => l.id === selectedLessonId);
    if (!lesson) {
      setSelectedLessonId(null);
      return null;
    }
    return (
      <TheoryLessonView
        lesson={lesson}
        isComplete={progress.isLessonComplete(lesson.id)}
        onComplete={handleLessonComplete}
        onBack={() => setSelectedLessonId(null)}
      />
    );
  }

  if (selectedModule) {
    const allLessonIds = selectedModule.lessons.map(l => l.id);
    const moduleComplete = progress.isModuleComplete(allLessonIds);
    const completedCount = allLessonIds.filter(id => progress.isLessonComplete(id)).length;

    return (
      <div className="space-y-3">
        <button
          onClick={() => setSelectedModule(null)}
          className="flex items-center gap-1 text-xs font-medium text-accent-light dark:text-accent-dark hover:underline"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to modules
        </button>

        <div className="card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-primary-light dark:text-primary-dark">
              {selectedModule.icon} {selectedModule.title}
            </h3>
            {moduleComplete && (
              <span className="text-[10px] font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                Complete
              </span>
            )}
          </div>
          <p className="text-xs text-secondary-light dark:text-secondary-dark">
            {selectedModule.description}
          </p>
          <div className="flex items-center gap-2 text-xs text-secondary-light dark:text-secondary-dark">
            <span>{completedCount}/{allLessonIds.length} lessons</span>
            <span className="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-light dark:bg-accent-dark rounded-full transition-all"
                style={{ width: `${(completedCount / allLessonIds.length) * 100}%` }}
              />
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {selectedModule.lessons.map((lesson, idx) => {
            const isComplete = progress.isLessonComplete(lesson.id);
            return (
              <button
                key={lesson.id}
                onClick={() => setSelectedLessonId(lesson.id)}
                className="card p-3 w-full text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 active:scale-[0.99]"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    isComplete
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                      : 'bg-accent-light/10 dark:bg-accent-dark/10 text-accent-light dark:text-accent-dark'
                  }`}>
                    {isComplete ? '✓' : idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-primary-light dark:text-primary-dark">
                      {lesson.title}
                    </div>
                    <div className="text-[10px] text-secondary-light dark:text-secondary-dark mt-0.5">
                      {lesson.exercises.length} exercises
                    </div>
                  </div>
                  {isComplete && (
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-center mb-2">
        <p className="text-xs text-secondary-light dark:text-secondary-dark">
          Complete lessons to unlock music theory concepts
        </p>
        {progress.totalLessonsCompleted > 0 && (
          <p className="text-[10px] text-accent-light dark:text-accent-dark mt-1">
            {progress.totalLessonsCompleted} lesson{progress.totalLessonsCompleted !== 1 ? 's' : ''} completed
          </p>
        )}
      </div>

      <div className="space-y-2">
        {theoryModules.map((mod) => {
          const allLessonIds = mod.lessons.map(l => l.id);
          const moduleComplete = progress.isModuleComplete(allLessonIds);
          const completedCount = allLessonIds.filter(id => progress.isLessonComplete(id)).length;

          return (
            <button
              key={mod.id}
              onClick={() => setSelectedModule(mod)}
              className="card p-4 w-full text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 active:scale-[0.99]"
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
                  moduleComplete
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-gradient-to-br from-accent-light/20 to-accent-light/5 dark:from-accent-dark/20 dark:to-accent-dark/5'
                }`}>
                  {mod.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-sm text-primary-light dark:text-primary-dark">
                      {mod.title}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                      {mod.level}
                    </span>
                  </div>
                  <p className="text-xs text-secondary-light dark:text-secondary-dark line-clamp-1">
                    {mod.description}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[10px] text-accent-light dark:text-accent-dark">
                      {mod.lessons.length} lesson{mod.lessons.length !== 1 ? 's' : ''}
                    </span>
                    <span className="text-[10px] text-secondary-light dark:text-secondary-dark">
                      {completedCount}/{mod.lessons.length} complete
                    </span>
                  </div>
                </div>
                <svg className="w-4 h-4 text-secondary-light dark:text-secondary-dark flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
