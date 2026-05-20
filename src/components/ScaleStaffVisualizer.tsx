import { useMemo } from 'react';
import type { ScaleNote } from '../types';
import { StaffNotation } from './StaffNotation';
import { getNoteNameWithOctave } from '../data/notes';
import { useDarkMode } from '../hooks/useDarkMode';

interface ScaleStaffVisualizerProps {
  scaleNotes: ScaleNote[];
  currentNoteIndex: number;
  beatsPlayed: number;
  totalBeats: number;
  isRest: boolean;
  isPlaying: boolean;
}

export function ScaleStaffVisualizer({
  scaleNotes,
  currentNoteIndex,
  beatsPlayed,
  totalBeats,
  isRest,
  isPlaying,
}: ScaleStaffVisualizerProps) {
  const { isDark } = useDarkMode();
  const staffNotes = useMemo(() => {
    if (scaleNotes.length === 0) return [];

    const startIdx = Math.max(0, currentNoteIndex - 4);
    const endIdx = Math.min(scaleNotes.length - 1, currentNoteIndex + 2);
    const visible = scaleNotes.slice(startIdx, endIdx + 1);

    return visible.map((sn) => {
      const parsed = getNoteNameWithOctave(sn.note);
      const clefNote: {
        note: string;
        octave: number;
        value: 'quarter';
        accidental?: 'sharp' | 'flat';
      } = { note: parsed.note, octave: parsed.octave, value: 'quarter' };
      if (parsed.accidental) clefNote.accidental = parsed.accidental;
      return clefNote;
    });
  }, [scaleNotes, currentNoteIndex]);

  const displayIndex = useMemo(() => {
    if (scaleNotes.length === 0) return undefined;
    const startIdx = Math.max(0, currentNoteIndex - 4);
    return currentNoteIndex - startIdx;
  }, [scaleNotes, currentNoteIndex]);

  const currentNote = scaleNotes[currentNoteIndex];
  const noteName = currentNote ? currentNote.note.replace(/\d/g, '') : '';

  const beatsLabel = `${beatsPlayed + 1} / ${totalBeats}`;

  const progressValue = totalBeats > 0 ? ((beatsPlayed + 1) / totalBeats) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex justify-center overflow-x-auto py-2">
        <div className="relative">
          <StaffNotation
            notes={staffNotes}
            highlightIndex={displayIndex}
            showClef={staffNotes.length > 0}
            showBarLines={false}
            isDark={isDark}
          />
        </div>
      </div>

      {isPlaying && (
        <div className="text-center space-y-1">
          {isRest ? (
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-medium text-secondary-light dark:text-secondary-dark">
                REST / BREATHE
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center gap-2">
                <span className="text-lg font-bold text-primary-light dark:text-primary-dark">
                  {noteName}
                </span>
                <span className="text-xs font-medium text-accent-light dark:text-accent-dark">
                  {beatsLabel}
                </span>
              </div>
              <div className="w-full max-w-[120px] mx-auto h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent-light dark:bg-accent-dark rounded-full transition-all duration-200"
                  style={{ width: `${progressValue}%` }}
                />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
