import { useState, useCallback, useMemo } from 'react';
import type { TheoryExerciseData } from '../types';
import { StaffNotation } from './StaffNotation';
import { ClarinetDiagram } from './ClarinetDiagram';
import { getNoteByName } from '../data/fingerings';
import type { KeyId } from '../types';

interface TheoryExerciseProps {
  exercise: TheoryExerciseData;
  onComplete: (score: number, total: number) => void;
}

interface MCQOption {
  label: string;
  isCorrect: boolean;
}

export function TheoryExercise({ exercise, onComplete }: TheoryExerciseProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const options: MCQOption[] = useMemo(
    () => (exercise.options || []).map(opt => ({
      label: opt,
      isCorrect: opt === exercise.correctAnswer,
    })),
    [exercise.options, exercise.correctAnswer]
  );

  const handleOptionSelect = useCallback((option: string) => {
    if (showResult) return;
    setSelectedOption(option);
  }, [showResult]);

  const handleCheck = useCallback(() => {
    if (!selectedOption) return;
    const correct = selectedOption === exercise.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    onComplete(correct ? 1 : 0, 1);
  }, [selectedOption, exercise.correctAnswer, onComplete]);

  const handleNext = useCallback(() => {
    setSelectedOption(null);
    setShowResult(false);
    setIsCorrect(null);
  }, []);

  const getOptionClass = (option: MCQOption) => {
    if (!showResult) {
      return selectedOption === option.label
        ? 'ring-2 ring-accent-light dark:ring-accent-dark bg-accent-light/10 dark:bg-accent-dark/10'
        : 'bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark hover:border-accent-light/50 dark:hover:border-accent-dark/50';
    }
    if (option.isCorrect) {
      return 'bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-600 text-green-800 dark:text-green-200';
    }
    if (option.label === selectedOption && !option.isCorrect) {
      return 'bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-800 dark:text-red-200';
    }
    return 'bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark opacity-50';
  };

  const matchedKeys: KeyId[] = useMemo(() => {
    if (exercise.type !== 'match-fingering' || !exercise.staffNotes?.length) return [];
    const sn = exercise.staffNotes[0];
    const noteData = getNoteByName(`${sn.note}${sn.octave}`);
    return (noteData?.keys || []) as KeyId[];
  }, [exercise]);

  return (
    <div className="space-y-4" key={exercise.id}>
      <div className="text-center space-y-3">
        {exercise.staffNotes && exercise.staffNotes.length > 0 && (
          <div className="flex justify-center">
            <StaffNotation
              notes={exercise.staffNotes}
              showClef
              showBarLines={false}
              isDark={false}
            />
          </div>
        )}

        {exercise.type === 'match-fingering' && matchedKeys.length > 0 && (
          <div className="flex justify-center">
            <div className="w-[140px]">
              <ClarinetDiagram pressedKeys={matchedKeys} />
            </div>
          </div>
        )}

        <p className="text-sm font-medium text-primary-light dark:text-primary-dark">
          {exercise.question}
        </p>

        {exercise.hint && !showResult && (
          <p className="text-[10px] text-secondary-light dark:text-secondary-dark italic">
            💡 {exercise.hint}
          </p>
        )}
      </div>

      <div className="space-y-2">
        {options.map((opt) => (
          <button
            key={opt.label}
            onClick={() => handleOptionSelect(opt.label)}
            disabled={showResult}
            className={`w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 text-left ${getOptionClass(opt)}`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {!showResult && selectedOption && (
        <div className="flex justify-center">
          <button
            onClick={handleCheck}
            className="btn-primary text-sm py-2 px-8"
          >
            Check Answer
          </button>
        </div>
      )}

      {showResult && (
        <div className="space-y-3 animate-fade-in">
          <div className={`p-3 rounded-xl text-sm ${
            isCorrect
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
          }`}>
            <div className="font-semibold mb-1">
              {isCorrect ? '✓ Correct!' : '✗ Not quite'}
            </div>
            <div className="text-xs opacity-80">{exercise.explanation}</div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="btn-primary text-sm py-2 px-8"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
