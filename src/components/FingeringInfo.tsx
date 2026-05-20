import type { Note } from '../types';
import { noteToFrequency, playNote } from '../data/audio';
import { SpeakerWaveIcon } from '@heroicons/react/24/outline';

interface FingeringInfoProps {
  note: Note;
}

const registerNames = {
  chalumeau: 'Chalumeau',
  clarion: 'Clarion',
  altissimo: 'Altissimo'
};

export function FingeringInfo({ note }: FingeringInfoProps) {
  const noteName = note.note.replace(/\d/g, '');
  const octave = note.note.replace(/[A-G][#b]?/g, '');

  const handlePlay = () => {
    playNote(note.note, 0.6, 'triangle');
  };

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-primary-light dark:text-primary-dark tracking-tight">
            {noteName}
          </span>
          <span className="text-2xl font-medium text-secondary-light dark:text-secondary-dark">
            {octave}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePlay}
            className="w-9 h-9 rounded-full bg-accent-light/10 dark:bg-accent-dark/10 hover:bg-accent-light/20 dark:hover:bg-accent-dark/20 flex items-center justify-center text-accent-light dark:text-accent-dark transition-all active:scale-90"
            aria-label={`Play ${note.note}`}
          >
            <SpeakerWaveIcon className="w-4 h-4" />
          </button>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-light/10 dark:bg-accent-dark/10 text-accent-light dark:text-accent-dark">
            {registerNames[note.register]}
          </span>
        </div>
      </div>
      {note.description && (
        <p className="text-xs text-secondary-light dark:text-secondary-dark">
          {note.description}
        </p>
      )}
      <div className="flex items-center gap-2 text-[10px] text-secondary-light dark:text-secondary-dark">
        <span className="font-mono">{noteToFrequency(note.note).toFixed(1)} Hz</span>
        <span className="opacity-50">|</span>
        <span>A4 = 440Hz</span>
      </div>
    </div>
  );
}