import { describe, it, expect } from 'vitest';
import { playClick, playRestBeat, resumeAudioContext } from '../data/metronome';

describe('Metronome Audio', () => {
  it('playClick exports a function', () => {
    expect(typeof playClick).toBe('function');
  });

  it('playRestBeat exports a function', () => {
    expect(typeof playRestBeat).toBe('function');
  });

  it('resumeAudioContext exports a function', () => {
    expect(typeof resumeAudioContext).toBe('function');
  });

  it('playClick can be called with default params', () => {
    expect(() => playClick()).not.toThrow();
  });

  it('playClick can be called with accent', () => {
    expect(() => playClick(true)).not.toThrow();
  });

  it('playClick can be called with all params', () => {
    expect(() => playClick(true, 120, 'quarter')).not.toThrow();
    expect(() => playClick(false, 60, 'eighth')).not.toThrow();
    expect(() => playClick(true, 200, 'triplet')).not.toThrow();
    expect(() => playClick(true, 100, 'sixteenth')).not.toThrow();
  });

  it('playRestBeat can be called', () => {
    expect(() => playRestBeat()).not.toThrow();
    expect(() => playRestBeat(120)).not.toThrow();
  });

  it('resumeAudioContext can be called without error', () => {
    expect(() => resumeAudioContext()).not.toThrow();
  });
});
