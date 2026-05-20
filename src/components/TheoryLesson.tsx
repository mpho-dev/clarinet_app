import { useState, useCallback, useRef } from 'react';
import type { TheoryLesson as TheoryLessonType } from '../types';
import { TheoryExercise } from './TheoryExercise';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface TheoryLessonProps {
  lesson: TheoryLessonType;
  isComplete: boolean;
  onComplete: (lessonId: string, score: number, total: number) => void;
  onBack: () => void;
}

export function TheoryLessonView({ lesson, isComplete, onComplete, onBack }: TheoryLessonProps) {
  const [phase, setPhase] = useState<'content' | 'exercises'>(
    isComplete ? 'exercises' : 'content'
  );
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseResults, setExerciseResults] = useState<Record<string, { score: number; total: number }>>({});
  const resultsRef = useRef<Record<string, { score: number; total: number }>>({});

  const allExercisesDone = lesson.exercises.length > 0 && Object.keys(exerciseResults).length >= lesson.exercises.length;

  const handleExerciseComplete = useCallback((score: number, total: number) => {
    const ex = lesson.exercises[currentExerciseIndex];
    const updated = { ...resultsRef.current, [ex.id]: { score, total } };
    resultsRef.current = updated;
    setExerciseResults(updated);

    if (currentExerciseIndex < lesson.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
    } else {
      const totalScore = Object.values(updated).reduce(
        (acc, r) => ({ score: acc.score + r.score, total: acc.total + r.total }),
        { score: 0, total: 0 }
      );
      onComplete(lesson.id, totalScore.score, totalScore.total);
    }
  }, [lesson.id, lesson.exercises, currentExerciseIndex, onComplete]);

  const currentExercise = lesson.exercises[currentExerciseIndex];

  const overallScore = Object.values(exerciseResults).reduce(
    (acc, r) => ({ score: acc.score + r.score, total: acc.total + r.total }),
    { score: 0, total: 0 }
  );

  return (
    <div className="space-y-3">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-xs font-medium text-accent-light dark:text-accent-dark hover:underline"
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to lessons
      </button>

      {phase === 'content' && (
        <div className="card p-4 space-y-3 animate-fade-in">
          <h3 className="text-base font-semibold text-primary-light dark:text-primary-dark">
            {lesson.title}
          </h3>
          <div className="text-secondary-light dark:text-secondary-dark leading-relaxed whitespace-pre-line text-xs">
            {lesson.content}
          </div>
          {isComplete && (
            <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 text-xs font-medium">
              <CheckCircleIcon className="w-4 h-4" />
              Lesson completed
            </div>
          )}
          <button
            onClick={() => setPhase('exercises')}
            className="btn-primary text-sm py-2 px-6 w-full"
          >
            {isComplete ? 'Review Exercises' : 'Start Exercises'}
          </button>
        </div>
      )}

      {phase === 'exercises' && currentExercise && !allExercisesDone && (
        <div className="card p-4 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-secondary-light dark:text-secondary-dark">
              Exercise {currentExerciseIndex + 1} of {lesson.exercises.length}
            </span>
            {overallScore.total > 0 && (
              <span className="text-xs text-secondary-light dark:text-secondary-dark">
                Score: {overallScore.score}/{overallScore.total}
              </span>
            )}
          </div>
          <div className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent-light dark:bg-accent-dark rounded-full transition-all duration-300"
              style={{ width: `${(currentExerciseIndex / lesson.exercises.length) * 100}%` }}
            />
          </div>

          <TheoryExercise
            key={currentExercise.id}
            exercise={currentExercise}
            onComplete={handleExerciseComplete}
          />
        </div>
      )}

      {allExercisesDone && (
        <div className="card p-6 text-center space-y-3 animate-fade-in">
          <div className="w-12 h-12 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <CheckCircleIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-base font-semibold text-primary-light dark:text-primary-dark">
            Lesson Complete!
          </h3>
          <p className="text-sm text-secondary-light dark:text-secondary-dark">
            Score: {overallScore.score}/{overallScore.total}
            {overallScore.total > 0 && (
              <span className="ml-2">
                ({Math.round((overallScore.score / overallScore.total) * 100)}%)
              </span>
            )}
          </p>
          <button
            onClick={onBack}
            className="btn-primary text-sm py-2 px-8"
          >
            Back to Lessons
          </button>
        </div>
      )}
    </div>
  );
}
