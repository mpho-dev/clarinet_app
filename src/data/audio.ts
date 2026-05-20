import { NOTE_NAMES } from './notes';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function noteToFrequency(note: string): number {
  const match = note.match(/^([A-G][#b]?)(\d+)$/);
  if (!match) return 440;

  const noteName = match[1];
  const octave = parseInt(match[2]);

  const noteIndex = NOTE_NAMES.indexOf(noteName);
  if (noteIndex === -1) return 440;

  const a4Index = NOTE_NAMES.indexOf('A');
  const semitonesFromA4 = (octave - 4) * 12 + (noteIndex - a4Index);

  return 440 * Math.pow(2, semitonesFromA4 / 12);
}

export function playNote(note: string, duration: number = 0.8, type: OscillatorType = 'sine') {
  try {
    const ctx = getCtx();
    const now = ctx.currentTime;
    const freq = noteToFrequency(note);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.start(now);
    osc.stop(now + duration);
  } catch {
    // Audio unavailable
  }
}

export function playInterval(note1: string, note2: string, duration: number = 0.6) {
  try {
    const ctx = getCtx();
    const now = ctx.currentTime;

    const freq1 = noteToFrequency(note1);
    const freq2 = noteToFrequency(note2);

    for (const freq of [freq1, freq2]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.start(now);
      osc.stop(now + duration);
    }
  } catch {
    // Audio unavailable
  }
}
