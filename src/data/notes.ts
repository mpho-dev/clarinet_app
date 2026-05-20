import type { Register } from '../types';

export const NOTE_NAMES: readonly string[] = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'] as const;

export const ALL_NOTES: string[] = [];
for (let octave = 3; octave <= 7; octave++) {
  for (const name of NOTE_NAMES) {
    ALL_NOTES.push(`${name}${octave}`);
  }
}

export const FIRST_NOTE = 'E3';

export const REGISTER_INFO: Record<Register, { name: string; description: string; startNote: string; endNote: string }> = {
  chalumeau: { name: 'Chalumeau', description: 'Low register (E3 - Bb4)', startNote: 'E3', endNote: 'Bb4' },
  clarion: { name: 'Clarion', description: 'Middle register (B4 - C6)', startNote: 'B4', endNote: 'C6' },
  altissimo: { name: 'Altissimo', description: 'High register (C#6 - C7)', startNote: 'C#6', endNote: 'C7' },
};

export const ROOT_NOTES_BY_REGISTER: Record<Register, readonly string[]> = {
  chalumeau: ['E3', 'F3', 'F#3', 'G3', 'G#3', 'A3', 'Bb3', 'B3', 'C4', 'C#4', 'D4', 'Eb4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'Bb4'] as const,
  clarion: ['B4', 'C5', 'C#5', 'D5', 'Eb5', 'E5', 'F5', 'F#5', 'G5', 'G#5', 'A5', 'Bb5', 'B5', 'C6'] as const,
  altissimo: ['C#6', 'D6', 'Eb6', 'E6', 'F6', 'F#6', 'G6', 'G#6', 'A6', 'Bb6', 'B6', 'C7'] as const,
};

export const METRONOME_ROOT_NOTES = ['E3', 'F3', 'F#3', 'G3', 'G#3', 'A3', 'Bb3', 'B3', 'C4', 'C#4', 'D4', 'Eb4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'Bb4', 'B4', 'C5', 'C#5', 'D5', 'Eb5', 'E5', 'F5', 'G5', 'G#5', 'A5', 'Bb5', 'B5', 'C6'] as const;

export const DEFAULT_SCALE_ROOT = 'C5';

export const getRootNotesByRegister = (register: Register): readonly string[] => ROOT_NOTES_BY_REGISTER[register];

export function getNoteNameWithOctave(note: string): { note: string; octave: number; accidental?: 'sharp' | 'flat' } {
  const match = note.match(/^([A-G][#b]?)(\d+)$/);
  if (!match) return { note: 'C', octave: 4 };
  const rawName = match[1];
  const noteName = rawName.replace(/[#b]/, '');
  const octave = parseInt(match[2]);
  let accidental: 'sharp' | 'flat' | undefined;
  if (rawName.includes('#')) accidental = 'sharp';
  else if (rawName.includes('b')) accidental = 'flat';
  return { note: noteName, octave, accidental };
}

export const getAllRootNotes = (): readonly string[] => {
  const notes: string[] = [];
  for (const register of Object.keys(ROOT_NOTES_BY_REGISTER) as Register[]) {
    notes.push(...ROOT_NOTES_BY_REGISTER[register]);
  }
  return [...new Set(notes)].sort((a, b) => {
    const aIdx = ALL_NOTES.indexOf(a);
    const bIdx = ALL_NOTES.indexOf(b);
    return aIdx - bIdx;
  });
};