import { useState } from 'react';
import type { TutorialLevel } from '../types';
import { getTutorialsByLevel, tutorialLevels } from '../data/tutorials';
import { TutorialSection } from './TutorialSection';
import { ExerciseView } from './ExerciseView';
import { TheoryPanel } from './TheoryPanel';
import { usePracticeTimer } from '../hooks/usePracticeTimer';
import { BookOpenIcon, SparklesIcon, PlayCircleIcon, ClockIcon, MusicalNoteIcon } from '@heroicons/react/24/outline';

type LearnTab = 'lessons' | 'exercises' | 'practice' | 'theory';

const levelIcons: Record<TutorialLevel, React.ReactNode> = {
  beginner: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  ),
  intermediate: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  advanced: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
};

const levelLabels: Record<TutorialLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const levelDescriptions: Record<TutorialLevel, string> = {
  beginner: 'Start your clarinet journey here',
  intermediate: 'Build on your foundation',
  advanced: 'Master advanced techniques',
};

export function TutorialView() {
  const [tab, setTab] = useState<LearnTab>('lessons');
  const [activeLevel, setActiveLevel] = useState<TutorialLevel>('beginner');

  const tutorials = getTutorialsByLevel(activeLevel);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-center gap-2 p-1.5 bg-surface-light dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark">
        <button
          onClick={() => setTab('lessons')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            tab === 'lessons'
              ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
              : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
          }`}
        >
          <BookOpenIcon className="w-4 h-4" />
          <span>Lessons</span>
        </button>
        <button
          onClick={() => setTab('exercises')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            tab === 'exercises'
              ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
              : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
          }`}
        >
          <PlayCircleIcon className="w-4 h-4" />
          <span>Exercises</span>
        </button>
        <button
          onClick={() => setTab('practice')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            tab === 'practice'
              ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
              : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
          }`}
        >
          <ClockIcon className="w-4 h-4" />
          <span>Practice</span>
        </button>
        <button
          onClick={() => setTab('theory')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            tab === 'theory'
              ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
              : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
          }`}
        >
          <MusicalNoteIcon className="w-4 h-4" />
          <span>Theory</span>
        </button>
      </div>

      {tab === 'lessons' ? (
        <LessonsView
          activeLevel={activeLevel}
          setActiveLevel={setActiveLevel}
          tutorials={tutorials}
        />
      ) : tab === 'exercises' ? (
        <ExerciseView />
      ) : tab === 'theory' ? (
        <TheoryPanel />
      ) : (
        <PracticeView />
      )}
    </div>
  );
}

function PracticeView() {
  const timer = usePracticeTimer();

  return (
    <div className="max-w-lg mx-auto space-y-3">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">PRACTICE TRACKER</h2>
        <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
          Track your practice time and build a streak
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="card p-3 text-center">
          <div className="text-lg font-bold text-accent-light dark:text-accent-dark">
            {timer.formatDuration(timer.todayTotal)}
          </div>
          <div className="text-[10px] text-secondary-light dark:text-secondary-dark mt-0.5">Today</div>
        </div>
        <div className="card p-3 text-center">
          <div className="text-lg font-bold text-accent-light dark:text-accent-dark">
            {timer.formatDuration(timer.weekTotal)}
          </div>
          <div className="text-[10px] text-secondary-light dark:text-secondary-dark mt-0.5">This Week</div>
        </div>
        <div className="card p-3 text-center">
          <div className="text-lg font-bold text-accent-light dark:text-accent-dark">
            {timer.streak}
          </div>
          <div className="text-[10px] text-secondary-light dark:text-secondary-dark mt-0.5">Day Streak</div>
        </div>
      </div>

      <div className="card p-5 text-center space-y-3">
        {timer.isRunning ? (
          <>
            <div className="text-5xl font-bold text-primary-light dark:text-primary-dark tabular-nums">
              {timer.formatTime(timer.elapsed)}
            </div>
            <p className="text-xs text-secondary-light dark:text-secondary-dark">
              Practice session in progress...
            </p>
            <button
              onClick={timer.stop}
              className="px-6 py-3 rounded-xl font-medium text-sm bg-red-500 text-white hover:bg-red-600 active:scale-[0.97] transition-all"
            >
              Stop Session
            </button>
          </>
        ) : (
          <>
            <div className="w-14 h-14 mx-auto rounded-full bg-accent-light/10 dark:bg-accent-dark/10 flex items-center justify-center">
              <ClockIcon className="w-7 h-7 text-accent-light dark:text-accent-dark" />
            </div>
            <p className="text-sm text-primary-light dark:text-primary-dark font-medium">
              Start a practice session
            </p>
            <p className="text-xs text-secondary-light dark:text-secondary-dark">
              Sessions over 1 minute are saved to your log.
            </p>
            <button
              onClick={timer.start}
              className="btn-primary text-sm py-2.5 px-8"
            >
              Start Practice
            </button>
          </>
        )}
      </div>

      {timer.totalSessions > 0 && (
        <div className="card p-4">
          <div className="text-xs font-semibold text-secondary-light dark:text-secondary-dark uppercase tracking-wider mb-3">
            Session History ({timer.totalSessions} total)
          </div>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {[...timer.sessions].reverse().slice(0, 20).map(s => (
              <div key={s.id} className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                <span className="text-xs text-secondary-light dark:text-secondary-dark">
                  {new Date(s.startTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
                <span className="text-xs font-medium text-primary-light dark:text-primary-dark">
                  {timer.formatDuration(s.duration)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LessonsView({
  activeLevel,
  setActiveLevel,
  tutorials,
}: {
  activeLevel: TutorialLevel;
  setActiveLevel: (level: TutorialLevel) => void;
  tutorials: ReturnType<typeof getTutorialsByLevel>;
}) {
  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">LEARN</h2>
        <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
          {levelDescriptions[activeLevel]}
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 p-1.5 bg-surface-light dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark">
        {tutorialLevels.map((level) => {
          const isActive = activeLevel === level.id;
          return (
            <button
              key={level.id}
              onClick={() => setActiveLevel(level.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                transition-all duration-300
                ${isActive
                  ? 'bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-lg'
                  : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800'
                }
              `}
            >
              <span className={`transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
                {levelIcons[level.id]}
              </span>
              <span>{levelLabels[level.id]}</span>
            </button>
          );
        })}
      </div>

      <div className="card overflow-hidden divide-y divide-border-light dark:divide-border-dark">
        {tutorials.sections.map((section) => (
          <TutorialSection key={section.id} section={section} />
        ))}
      </div>

      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-light/20 to-accent-light/5 dark:from-accent-dark/20 dark:to-accent-dark/5 flex items-center justify-center">
            <BookOpenIcon className="w-5 h-5 text-accent-light dark:text-accent-dark" />
          </div>
          <div>
            <h3 className="font-semibold text-primary-light dark:text-primary-dark">Recommended Reading</h3>
            <p className="text-xs text-secondary-light dark:text-secondary-dark">{levelLabels[activeLevel]} level</p>
          </div>
        </div>
        <ul className="space-y-1">
          {tutorials.recommendedBooks.map((book, idx) => (
            <li key={idx} className="flex justify-between items-center py-2.5 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border border-transparent hover:border-accent-light/20 dark:hover:border-accent-dark/20">
              <span className="text-primary-light dark:text-primary-dark font-medium text-sm">{book.title}</span>
              <span className="text-secondary-light dark:text-secondary-dark text-xs">{book.author}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card p-4 bg-gradient-to-r from-accent-light/5 to-accent-light/10 dark:from-accent-dark/5 dark:to-accent-dark/10 border border-accent-light/20 dark:border-accent-dark/20">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-accent-light dark:text-accent-dark flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-primary-light dark:text-primary-dark">Pro Tip</p>
            <p className="text-xs text-secondary-light dark:text-secondary-dark mt-1">
              Practice regularly in short sessions for better results than occasional long practice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
