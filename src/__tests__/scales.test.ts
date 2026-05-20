import { describe, it, expect } from 'vitest';
import type { ScaleType } from '../types';
import { scales, getScaleNotes, getScaleByName, scaleTypes } from '../data/scales';

describe('Scale Types', () => {
  it('has 11 scale types', () => {
    expect(scales.length).toBe(11);
  });

  it('every scale has a valid name, type, and intervals', () => {
    for (const scale of scales) {
      expect(scale.name).toBeTruthy();
      expect(scale.type).toBeTruthy();
      expect(scale.intervals.length).toBeGreaterThan(0);
      expect(scale.intervals[0]).toBe(0);
    }
  });

  it('all scale types are exported in scaleTypes', () => {
    expect(scaleTypes.length).toBe(scales.length);
    for (const st of scaleTypes) {
      expect(scales.some(s => s.type === st.type)).toBe(true);
    }
  });
});

describe('getScaleByName', () => {
  it('finds major scale', () => {
    const major = getScaleByName('major');
    expect(major).toBeDefined();
    expect(major?.intervals).toEqual([0, 2, 4, 5, 7, 9, 11, 12]);
  });

  it('finds chromatic scale', () => {
    const chromatic = getScaleByName('chromatic');
    expect(chromatic).toBeDefined();
    expect(chromatic?.intervals.length).toBe(13);
  });

  it('returns undefined for unknown scale', () => {
    expect(getScaleByName('unknown' as ScaleType)).toBeUndefined();
  });
});

describe('getScaleNotes', () => {
  it('returns correct C major scale', () => {
    const notes = getScaleNotes('C5', [0, 2, 4, 5, 7, 9, 11, 12]);
    const names = notes.map(n => n.note);
    expect(names).toEqual(['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6']);
  });

  it('returns correct G major scale', () => {
    const notes = getScaleNotes('G4', [0, 2, 4, 5, 7, 9, 11, 12]);
    const names = notes.map(n => n.note);
    expect(names).toEqual(['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5']);
  });

  it('returns correct F major scale', () => {
    const notes = getScaleNotes('F4', [0, 2, 4, 5, 7, 9, 11, 12]);
    const names = notes.map(n => n.note);
    expect(names).toEqual(['F4', 'G4', 'A4', 'Bb4', 'C5', 'D5', 'E5', 'F5']);
  });

  it('returns correct A natural minor scale', () => {
    const notes = getScaleNotes('A4', [0, 2, 3, 5, 7, 8, 10, 12]);
    const names = notes.map(n => n.note);
    expect(names).toEqual(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5']);
  });

  it('returns correct chromatic scale', () => {
    const notes = getScaleNotes('C5', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(notes.length).toBe(13);
    expect(notes[0].note).toBe('C5');
    expect(notes[1].note).toBe('C#5');
    expect(notes[notes.length - 1].note).toBe('C6');
  });

  it('returns correct blues scale', () => {
    const notes = getScaleNotes('C5', [0, 3, 5, 6, 7, 10, 12]);
    const names = notes.map(n => n.note);
    expect(names).toEqual(['C5', 'Eb5', 'F5', 'F#5', 'G5', 'Bb5', 'C6']);
  });

  it('handles octave wrapping correctly (B major uses Eb/Bb per NOTE_NAMES)', () => {
    const notes = getScaleNotes('B4', [0, 2, 4, 5, 7, 9, 11, 12]);
    const names = notes.map(n => n.note);
    expect(names).toEqual(['B4', 'C#5', 'Eb5', 'E5', 'F#5', 'G#5', 'Bb5', 'B5']);
  });

  it('returns correct degrees for C major', () => {
    const notes = getScaleNotes('C5', [0, 2, 4, 5, 7, 9, 11, 12]);
    expect(notes[0].degree).toBe(1);
    expect(notes[0].intervalFromRoot).toBe(0);
    expect(notes[3].degree).toBe(4);
    expect(notes[3].intervalFromRoot).toBe(5);
    expect(notes[7].degree).toBe(8);
    expect(notes[7].intervalFromRoot).toBe(12);
  });

  it('returns empty array for invalid root note', () => {
    const notes = getScaleNotes('X5', [0, 2, 4]);
    expect(notes).toEqual([]);
  });

  it('returns empty array for missing octave', () => {
    const notes = getScaleNotes('C', [0, 2, 4]);
    expect(notes).toEqual([]);
  });
});
