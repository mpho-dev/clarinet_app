import { useEarTraining } from '../hooks/useEarTraining';
import { ArrowPathIcon, SpeakerWaveIcon } from '@heroicons/react/24/outline';

export function EarTrainingView() {
  const ear = useEarTraining();

  if (!ear.isActive) {
    return (
      <div className="max-w-lg mx-auto space-y-4">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">
            {ear.mode === 'notes' ? 'NOTE TRAINING' : 'INTERVAL TRAINING'}
          </h2>
          <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
            {ear.mode === 'notes'
              ? 'Listen to a note and identify it'
              : 'Listen to two notes and identify the interval'}
          </p>
        </div>

        <div className="card p-6 space-y-4">
          <div className="flex justify-center gap-2">
            {ear.availableModes.map(m => (
              <button
                key={m}
                onClick={() => ear.switchMode(m)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  ear.mode === m
                    ? 'bg-accent-light dark:bg-accent-dark text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {m === 'notes' ? 'Notes' : 'Intervals'}
              </button>
            ))}
          </div>

          <p className="text-xs text-secondary-light dark:text-secondary-dark text-center leading-relaxed">
            {ear.mode === 'notes'
              ? 'A note will be played. Choose the correct note name.'
              : 'Two notes will be played. Identify the interval between them.'}
          </p>

          <button
            onClick={ear.startTraining}
            className="btn-primary text-sm py-2.5 px-8 w-full"
          >
            Start Training
          </button>
        </div>
      </div>
    );
  }

  return <EarTrainingActive ear={ear} />;
}

function EarTrainingActive({ ear }: { ear: ReturnType<typeof useEarTraining> }) {
  const { question, selectedAnswer, isCorrect, score } = ear;

  if (!question) return null;

  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  const optionButtonClass = (option: string) => {
    if (selectedAnswer === null) {
      return 'bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark hover:border-accent-light/50 dark:hover:border-accent-dark/50 text-primary-light dark:text-primary-dark';
    }
    if (option === question.correctAnswer) {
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
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-secondary-light dark:text-secondary-dark">Score</span>
            <span className="text-sm font-bold text-green-600 dark:text-green-400">{score.correct}</span>
            <span className="text-xs text-secondary-light dark:text-secondary-dark">/</span>
            <span className="text-sm font-bold text-primary-light dark:text-primary-dark">{score.total}</span>
            <span className="text-xs text-secondary-light dark:text-secondary-dark mx-1">|</span>
            <span className="text-xs text-secondary-light dark:text-secondary-dark">Streak</span>
            <span className="text-sm font-bold text-accent-light dark:text-accent-dark">{score.streak}</span>
          </div>
          <span className="text-xs font-medium text-secondary-light dark:text-secondary-dark">{accuracy}%</span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mt-2">
          <div className="h-full bg-gradient-to-r from-accent-light to-accent-dark rounded-full transition-all duration-300" style={{ width: `${accuracy}%` }} />
        </div>
      </div>

      <div className="card p-8 flex flex-col items-center gap-4">
        <button
          onClick={ear.playCurrent}
          disabled={!ear.canPlay}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
            ear.canPlay
              ? 'bg-accent-light dark:bg-accent-dark text-white shadow-lg hover:scale-105 active:scale-95'
              : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark'
          }`}
        >
          <SpeakerWaveIcon className="w-8 h-8" />
        </button>
        <span className="text-xs text-secondary-light dark:text-secondary-dark">
          {ear.canPlay ? 'Tap to play' : 'Playing...'}
        </span>
      </div>

      <p className="text-center text-xs font-medium text-secondary-light dark:text-secondary-dark">
        {question.type === 'notes' ? 'Which note did you hear?' : 'What is this interval?'}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => ear.answer(option)}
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
            onClick={ear.nextQuestion}
            className="btn-primary text-sm py-2 px-6 flex items-center gap-2"
          >
            <ArrowPathIcon className="w-4 h-4" />
            Next Question
          </button>
        </div>
      )}
    </div>
  );
}
