import { describe, it, expect } from 'vitest';
import { fingerings, getNotesByRegister, getNoteByName } from '../data/fingerings';
import { ALL_NOTES } from '../data/notes';
import type { KeyId, Register } from '../types';

const allKeyIds: KeyId[] = [
  'register', 'lthumb', 'l1', 'l2', 'l3', 'lsliver', 'csharp',
  'lfsharpcsharp', 'leb', 'lfc', 'rfsharpcsharp', 'reb',
  'rgsharpdsharp', 'rfc', 'trill1', 'trill2', 'sidefsharpcsharp',
  'sidedsharpasharp', 'r1', 'r2', 'r3', 'rsliver',
  'akey', 'aflat',
];

describe('Fingering Data Integrity', () => {
  it('contains all notes from E3 to C7', () => {
    expect(fingerings.length).toBe(45);
    expect(fingerings[0].note).toBe('E3');
    expect(fingerings[fingerings.length - 1].note).toBe('C7');
  });

  it('every note has a valid name and octave', () => {
    for (const note of fingerings) {
      expect(note.name).toBeTruthy();
      expect(note.octave).toBeGreaterThanOrEqual(3);
      expect(note.octave).toBeLessThanOrEqual(7);
      expect(note.note).toBe(`${note.name}${note.octave}`);
    }
  });

  it('every note has a valid register', () => {
    const registers: Register[] = ['chalumeau', 'clarion', 'altissimo'];
    for (const note of fingerings) {
      expect(registers).toContain(note.register);
    }
  });

  it('all pressed key IDs exist in the KeyId type', () => {
    for (const note of fingerings) {
      for (const key of note.keys) {
        expect(allKeyIds).toContain(key);
      }
      if (note.alternatives) {
        for (const alt of note.alternatives) {
          for (const key of alt.keys) {
            expect(allKeyIds).toContain(key);
          }
        }
      }
    }
  });

  it('no duplicate notes', () => {
    const noteNames = fingerings.map(n => n.note);
    const unique = new Set(noteNames);
    expect(unique.size).toBe(noteNames.length);
  });

  it('notes are in ascending order', () => {
    for (let i = 1; i < fingerings.length; i++) {
      const prevIdx = ALL_NOTES.indexOf(fingerings[i - 1].note);
      const currIdx = ALL_NOTES.indexOf(fingerings[i].note);
      expect(currIdx).toBeGreaterThan(prevIdx);
    }
  });

  it('G4 (open note) has zero keys', () => {
    const g4 = getNoteByName('G4');
    expect(g4?.keys.length).toBe(0);
  });
});

describe('Register Boundaries', () => {
  it('chalumeau is E3 to Bb4', () => {
    const chalumeau = getNotesByRegister('chalumeau');
    expect(chalumeau[0].note).toBe('E3');
    expect(chalumeau[chalumeau.length - 1].note).toBe('Bb4');
  });

  it('clarion is B4 to C6', () => {
    const clarion = getNotesByRegister('clarion');
    expect(clarion[0].note).toBe('B4');
    expect(clarion[clarion.length - 1].note).toBe('C6');
  });

  it('altissimo is C#6 to C7', () => {
    const altissimo = getNotesByRegister('altissimo');
    expect(altissimo[0].note).toBe('C#6');
    expect(altissimo[altissimo.length - 1].note).toBe('C7');
  });

  it('each register has correct number of notes', () => {
    expect(getNotesByRegister('chalumeau').length).toBe(19);
    expect(getNotesByRegister('clarion').length).toBe(14);
    expect(getNotesByRegister('altissimo').length).toBe(12);
  });
});

describe('Alternative Fingerings', () => {
  it('alt fingering keys are valid', () => {
    for (const note of fingerings) {
      if (note.alternatives) {
        for (const alt of note.alternatives) {
          expect(alt.keys.length).toBeGreaterThan(0);
          for (const key of alt.keys) {
            expect(allKeyIds).toContain(key);
          }
        }
      }
    }
  });

  it('E3, F3, F#3 have alternative pinky fingerings', () => {
    const e3 = getNoteByName('E3');
    const f3 = getNoteByName('F3');
    const fsharp3 = getNoteByName('F#3');
    expect(e3?.alternatives).toBeDefined();
    expect(f3?.alternatives).toBeDefined();
    expect(fsharp3?.alternatives).toBeDefined();
  });
});

describe('getNotesByRegister', () => {
  it('returns correct notes for chalumeau', () => {
    const notes = getNotesByRegister('chalumeau');
    expect(notes[0].note).toBe('E3');
    expect(notes.some(n => n.note === 'Bb4')).toBe(true);
    expect(notes.some(n => n.note === 'B4')).toBe(false);
  });

  it('returns correct notes for clarion', () => {
    const notes = getNotesByRegister('clarion');
    expect(notes[0].note).toBe('B4');
    expect(notes[notes.length - 1].note).toBe('C6');
  });
});

describe('getNoteByName', () => {
  it('finds existing notes', () => {
    expect(getNoteByName('E3')?.note).toBe('E3');
    expect(getNoteByName('C6')?.note).toBe('C6');
    expect(getNoteByName('C#6')?.note).toBe('C#6');
  });

  it('returns undefined for nonexistent notes', () => {
    expect(getNoteByName('D3')).toBeUndefined();
    expect(getNoteByName('E2')).toBeUndefined();
    expect(getNoteByName('C8')).toBeUndefined();
  });

  it('returns correct key count for known notes', () => {
    const g3 = getNoteByName('G3');
    expect(g3?.keys.length).toBe(7);

    const g4 = getNoteByName('G4');
    expect(g4?.keys.length).toBe(0);
  });
});
