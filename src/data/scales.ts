import type { Scale, ScaleType, Register, ScaleNote } from '../types';
import { NOTE_NAMES, ROOT_NOTES_BY_REGISTER, DEFAULT_SCALE_ROOT } from './notes';

export const scales: Scale[] = [
  { name: 'Major', type: 'major', intervals: [0, 2, 4, 5, 7, 9, 11, 12] },
  { name: 'Natural Minor', type: 'minor_natural', intervals: [0, 2, 3, 5, 7, 8, 10, 12] },
  { name: 'Harmonic Minor', type: 'minor_harmonic', intervals: [0, 2, 3, 5, 7, 8, 11, 12] },
  { name: 'Melodic Minor', type: 'minor_melodic', intervals: [0, 2, 3, 5, 7, 9, 11, 12] },
  { name: 'Diminished', type: 'diminished', intervals: [0, 3, 6, 9, 12] },
  { name: 'Whole Tone', type: 'whole_tone', intervals: [0, 2, 4, 6, 8, 10, 12] },
  { name: 'Chromatic', type: 'chromatic', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  { name: 'Blues', type: 'blues', intervals: [0, 3, 5, 6, 7, 10, 12] },
  { name: 'Pentatonic Major', type: 'pentatonic_major', intervals: [0, 2, 4, 7, 9, 12] },
  { name: 'Pentatonic Minor', type: 'pentatonic_minor', intervals: [0, 3, 5, 7, 10, 12] },
  { name: 'Bebop Dominant', type: 'bebop_dominant', intervals: [0, 2, 4, 5, 7, 9, 10, 11, 12] },
];

export function getScaleNotes(rootNote: string, intervals: number[]): ScaleNote[] {
  const rootMatch = rootNote.match(/^([A-G][#b]?)(\d+)$/);
  if (!rootMatch) return [];
  
  const noteName = rootMatch[1];
  const rootOctave = parseInt(rootMatch[2]);
  
  const rootIndex = NOTE_NAMES.indexOf(noteName);
  if (rootIndex === -1) return [];
  
  const notes: ScaleNote[] = [];
  for (const interval of intervals) {
    const noteIndex = (rootIndex + interval) % 12;
    const octave = rootOctave + Math.floor((rootIndex + interval) / 12);
    const fullNote = `${NOTE_NAMES[noteIndex]}${octave}`;
    notes.push({ note: fullNote, degree: notes.length + 1, intervalFromRoot: interval });
  }
  return notes;
}

export const rootNotesByRegister = ROOT_NOTES_BY_REGISTER;

export function getScalesForRegister(register: Register): { rootNote: string; scaleType: ScaleType; notes: ScaleNote[] }[] {
  const rootNotes = ROOT_NOTES_BY_REGISTER[register];
  const result: { rootNote: string; scaleType: ScaleType; notes: ScaleNote[] }[] = [];
  
  for (const rootNote of rootNotes) {
    for (const scale of scales) {
      const notes = getScaleNotes(rootNote, scale.intervals);
      if (notes.length > 0) {
        result.push({
          rootNote,
          scaleType: scale.type,
          notes,
        });
      }
    }
  }
  
  return result;
}

export function getScaleByName(type: ScaleType): Scale | undefined {
  return scales.find(s => s.type === type);
}

export const scaleTypes: { type: ScaleType; name: string }[] = scales.map(s => ({
  type: s.type,
  name: s.name,
}));

export { DEFAULT_SCALE_ROOT };