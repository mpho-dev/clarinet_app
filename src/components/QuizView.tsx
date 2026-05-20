import { useState } from 'react';
import { useQuizState } from '../hooks/useQuizState';
import { ClarinetDiagram } from './ClarinetDiagram';
import { EarTrainingView } from './EarTrainingView';
import { REGISTER_OPTIONS_WITH_COLORS } from '../data/registers';
import type { KeyId } from '../types';
import { SparklesIcon, SpeakerWaveIcon } from '@heroicons/react/24/outline';

type QuizTab = 'fingering' | 'ear';

function QuizTabs({ active, onTabChange }: { active: QuizTab; onTabChange: (t: QuizTab) => void }) {
  return (
    <div className="flex items-center justify-center gap-2 p-1.5 bg-surface-light dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark">
      <button
        onClick={() => onTabChange('fingering')}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
          active === 'fingering'
            ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
            : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
        }`}
      >
        <SparklesIcon className="w-4 h-4" />
        <span>Fingering Quiz</span>
      </button>
      <button
        onClick={() => onTabChange('ear')}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
          active === 'ear'
            ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
            : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
        }`}
      >
        <SpeakerWaveIcon className="w-4 h-4" />
        <span>Ear Training</span>
      </button>
    </div>
  );
}

export function QuizView() {
  const [tab, setTab] = useState<QuizTab>('fingering');
  const quiz = useQuizState();

  if (!quiz.isActive && tab === 'fingering') {
    return (
      <div className="max-w-lg mx-auto space-y-4">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">QUIZ</h2>
          <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
            Test your clarinet fingering and ear training
          </p>
        </div>

        <QuizTabs active={tab} onTabChange={setTab} />

        <div className="card p-6 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-accent-light/20 to-accent-light/5 dark:from-accent-dark/20 dark:to-accent-dark/5 flex items-center justify-center">
            <SparklesIcon className="w-8 h-8 text-accent-light dark:text-accent-dark" />
          </div>

          <div className="space-y-2">
            <p className="text-sm text-primary-light dark:text-primary-dark font-medium">
              Name that fingering!
            </p>
            <p className="text-xs text-secondary-light dark:text-secondary-dark leading-relaxed">
              A fingering will appear on the clarinet diagram.
              Choose the correct note name from four options.
            </p>
          </div>

          <button
            onClick={quiz.startQuiz}
            className="btn-primary text-sm py-2.5 px-8"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (!quiz.isActive && tab === 'ear') {
    return <EarTrainingView />;
  }

  if (quiz.isActive) {
    return <FingeringQuizActive quiz={quiz} />;
  }

  return null;
}

function FingeringQuizActive({ quiz }: { quiz: ReturnType<typeof useQuizState> }) {
  const { question, selectedAnswer, isCorrect, score } = quiz;

  if (!question) return null;

  const pressedKeys = question.pressedKeys as KeyId[];
  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  const optionButtonClass = (option: string) => {
    if (selectedAnswer === null) {
      return 'bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark hover:border-accent-light/50 dark:hover:border-accent-dark/50 hover:bg-accent-light/5 dark:hover:bg-accent-dark/5 text-primary-light dark:text-primary-dark';
    }
    if (option === question.noteName) {
      return 'bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-600 text-green-800 dark:text-green-200';
    }
    if (option === selectedAnswer && !isCorrect) {
      return 'bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-800 dark:text-red-200';
    }
    return 'bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark opacity-50 text-secondary-light dark:text-secondary-dark';
  };

  return (
    <div className="max-w-lg mx-auto space-y-3">
      <div className="card p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-secondary-light dark:text-secondary-dark">Score</span>
              <span className="text-sm font-bold text-green-600 dark:text-green-400">{score.correct}</span>
              <span className="text-xs text-secondary-light dark:text-secondary-dark">/</span>
              <span className="text-sm font-bold text-primary-light dark:text-primary-dark">{score.total}</span>
            </div>
            <span className="text-xs text-secondary-light dark:text-secondary-dark mx-1">|</span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-secondary-light dark:text-secondary-dark">Streak</span>
              <span className="text-sm font-bold text-accent-light dark:text-accent-dark">{score.streak}</span>
            </div>
          </div>
          <span className="text-xs font-medium text-secondary-light dark:text-secondary-dark">
            {accuracy}%
          </span>
        </div>

        <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-light to-accent-dark rounded-full transition-all duration-300"
            style={{ width: `${accuracy}%` }}
          />
        </div>
      </div>

      <div className="card p-4 flex justify-center">
        <div className="w-full max-w-[240px]">
          <ClarinetDiagram pressedKeys={pressedKeys} />
        </div>
      </div>

      <div className="flex justify-center">
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
          REGISTER_OPTIONS_WITH_COLORS.find(r => r.value === question.register)?.color || ''
        }`}>
          {REGISTER_OPTIONS_WITH_COLORS.find(r => r.value === question.register)?.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => quiz.answer(option)}
            disabled={selectedAnswer !== null}
            className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${optionButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer && (
        <div className="flex justify-center animate-fade-in">
          <button
            onClick={quiz.nextQuestion}
            className="btn-primary text-sm py-2 px-6 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Next Question
          </button>
        </div>
      )}
    </div>
  );
}
