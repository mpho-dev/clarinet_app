import { useExerciseSession } from '../hooks/useExerciseSession';
import { ClarinetDiagram } from './ClarinetDiagram';
import type { KeyId } from '../types';
import { CheckCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const levelColors: Record<string, string> = {
  beginner: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  intermediate: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  advanced: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function StepTimer({ remaining, total }: { remaining: number; total: number }) {
  const pct = total > 0 ? (remaining / total) * 100 : 0;
  return (
    <div className="text-center space-y-1">
      <div className="text-3xl font-bold text-primary-light dark:text-primary-dark tabular-nums">
        {formatTime(remaining)}
      </div>
      <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent-light dark:bg-accent-dark rounded-full transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function BreathVisualizer({ isInhale }: { isInhale: boolean }) {
  return (
    <div className="flex items-center justify-center h-24">
      <div className={`w-16 h-16 rounded-full border-4 transition-all duration-1000 ${
        isInhale
          ? 'border-accent-light dark:border-accent-dark scale-110 bg-accent-light/10 dark:bg-accent-dark/10'
          : 'border-gray-300 dark:border-gray-600 scale-90 bg-transparent'
      }`}>
        <div className={`w-full h-full rounded-full transition-all duration-1000 ${
          isInhale
            ? 'scale-110 opacity-30 bg-accent-light dark:bg-accent-dark'
            : 'scale-75 opacity-10 bg-gray-400 dark:bg-gray-500'
        }`} />
      </div>
    </div>
  );
}

export function ExerciseView() {
  const session = useExerciseSession();

  if (session.state.phase === 'idle') {
    return (
      <div className="max-w-lg mx-auto space-y-3">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">PRACTICE EXERCISES</h2>
          <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
            Guided practice sessions based on tutorial content
          </p>
        </div>

        <div className="space-y-2">
          {session.exercises.map(ex => (
            <button
              key={ex.id}
              onClick={() => session.startExercise(ex.id)}
              className="card p-4 w-full text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 active:scale-[0.99]"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-light/20 to-accent-light/5 dark:from-accent-dark/20 dark:to-accent-dark/5 flex items-center justify-center text-lg flex-shrink-0">
                  {ex.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-sm text-primary-light dark:text-primary-dark">
                      {ex.title}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${levelColors[ex.level]}`}>
                      {ex.level}
                    </span>
                  </div>
                  <p className="text-xs text-secondary-light dark:text-secondary-dark line-clamp-1">
                    {ex.subtitle} — {ex.description}
                  </p>
                  <p className="text-xs text-accent-light dark:text-accent-dark mt-1">
                    {ex.steps.length} steps
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (session.state.phase === 'complete') {
    return (
      <div className="max-w-lg mx-auto">
        <div className="card p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <CheckCircleIcon className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">
            Exercise Complete!
          </h2>
          <p className="text-sm text-secondary-light dark:text-secondary-dark">
            Great work on {session.state.exercise?.title}. You completed all {session.totalSteps} steps.
          </p>
          <button
            onClick={session.stopExercise}
            className="btn-primary text-sm py-2 px-6"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  if (!session.currentStep) return null;

  const step = session.currentStep;
  const stepDuration = step.duration || 0;
  const remaining = session.state.stepTimeRemaining;

  return (
    <div className="max-w-lg mx-auto space-y-3">
      <div className="card p-2">
        <div className="flex items-center justify-between px-2">
          <span className="text-xs font-medium text-secondary-light dark:text-secondary-dark">
            Step {session.currentStepNumber} of {session.totalSteps}
          </span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-light dark:bg-accent-dark rounded-full transition-all duration-300"
                style={{ width: `${session.progress * 100}%` }}
              />
            </div>
            <button
              onClick={session.stopExercise}
              className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-secondary-light dark:text-secondary-dark"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="card p-5 space-y-4">
        <div className="text-center">
          <h3 className="text-base font-semibold text-primary-light dark:text-primary-dark">
            {step.title}
          </h3>
          {step.instruction && (
            <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
              {step.instruction}
            </p>
          )}
        </div>

        {(step.type === 'fingering' || (step.type === 'instruction' && step.keys && step.keys.length > 0)) && (
          <div className="flex justify-center">
            <div className="w-full max-w-[200px]">
              <ClarinetDiagram pressedKeys={session.pressedKeys as KeyId[]} />
            </div>
          </div>
        )}

        {step.type === 'breath' && (
          <BreathVisualizer isInhale={step.title.toLowerCase().includes('breathe in') || step.title.toLowerCase().includes('inhale')} />
        )}

        {stepDuration > 0 && (
          <StepTimer remaining={remaining} total={stepDuration} />
        )}

        {step.tips && step.tips.length > 0 && (
          <div className="bg-accent-light/5 dark:bg-accent-dark/5 rounded-xl p-3 border border-accent-light/20 dark:border-accent-dark/20">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-light dark:text-accent-dark mb-1.5">
              Tips
            </p>
            <ul className="space-y-1">
              {step.tips.map((tip, i) => (
                <li key={i} className="text-xs text-secondary-light dark:text-secondary-dark flex items-start gap-1.5">
                  <span className="text-accent-light dark:text-accent-dark mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex justify-center gap-3">
          {session.state.isStepComplete && (
            <button
              onClick={session.completeStep}
              className="btn-primary text-sm py-2 px-6 flex items-center gap-2"
            >
              <CheckCircleIcon className="w-4 h-4" />
              Next Step
            </button>
          )}
          {!session.state.isStepComplete && (
            <button
              onClick={session.skipStep}
              className="btn-secondary text-xs py-1.5 px-4"
            >
              Skip
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
