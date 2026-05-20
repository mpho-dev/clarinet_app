import { MusicalNoteIcon } from '@heroicons/react/24/outline';
import { MusicalNoteIcon as MusicalNoteIconSolid } from '@heroicons/react/24/solid';
import { ScaleIcon } from '@heroicons/react/24/outline';
import { ScaleIcon as ScaleIconSolid } from '@heroicons/react/24/solid';
import { BookOpenIcon } from '@heroicons/react/24/outline';
import { BookOpenIcon as BookOpenIconSolid } from '@heroicons/react/24/solid';
import { ClockIcon } from '@heroicons/react/24/outline';
import { ClockIcon as ClockIconSolid } from '@heroicons/react/24/solid';
import { SparklesIcon } from '@heroicons/react/24/outline';
import { SparklesIcon as SparklesIconSolid } from '@heroicons/react/24/solid';
import { ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import { ArrowsRightLeftIcon as ArrowsRightLeftIconSolid } from '@heroicons/react/24/solid';

export type ViewMode = 'fingering' | 'scales' | 'tutorials' | 'metronome' | 'quiz' | 'transpose';

interface NavigationTabsProps {
  activeView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

const tabs: { id: ViewMode; label: string; icon: typeof MusicalNoteIconSolid; outlineIcon: typeof MusicalNoteIcon }[] = [
  { id: 'fingering', label: 'Fingering', icon: MusicalNoteIconSolid, outlineIcon: MusicalNoteIcon },
  { id: 'scales', label: 'Scales', icon: ScaleIconSolid, outlineIcon: ScaleIcon },
  { id: 'tutorials', label: 'Learn', icon: BookOpenIconSolid, outlineIcon: BookOpenIcon },
  { id: 'transpose', label: 'Transpose', icon: ArrowsRightLeftIconSolid, outlineIcon: ArrowsRightLeftIcon },
  { id: 'quiz', label: 'Quiz', icon: SparklesIconSolid, outlineIcon: SparklesIcon },
  { id: 'metronome', label: 'Metronome', icon: ClockIconSolid, outlineIcon: ClockIcon },
];

export function NavigationTabs({ activeView, onViewChange }: NavigationTabsProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-pb bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-border-light dark:border-border-dark">
      <div className="flex items-center justify-around px-1 py-1.5">
        {tabs.map((tab) => {
          const isActive = activeView === tab.id;
          const Icon = isActive ? tab.icon : tab.outlineIcon;
          
          return (
            <button
              key={tab.id}
              onClick={() => onViewChange(tab.id)}
              className={`
                relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg
                transition-all duration-200 min-w-[60px]
                ${isActive 
                  ? 'text-accent-light dark:text-accent-dark' 
                  : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
                }
              `}
              aria-pressed={isActive}
            >
              <div className={`transition-transform duration-200 ${isActive ? 'scale-105' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[9px] font-medium ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
