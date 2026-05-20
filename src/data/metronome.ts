let audioContext: AudioContext | null = null;
let globalVolume = 0.5;

export type Subdivision = 'quarter' | 'eighth' | 'triplet' | 'sixteenth';

function initAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    try {
      audioContext = new AudioContextClass();
    } catch {
      return null;
    }
  }
  return audioContext;
}

export function playClick(isAccent: boolean = false, _bpm: number = 120, subdivision: Subdivision = 'quarter') {
  const ctx = initAudioContext();
  if (!ctx) return;
  
  const now = ctx.currentTime;
  
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  let frequency = isAccent ? 1200 : 800;
  let duration = 0.03;
  let volume = (isAccent ? 0.8 : 0.5) * globalVolume;
  
  // Adjust for subdivision
  switch (subdivision) {
    case 'eighth':
      frequency = isAccent ? 1000 : 700;
      duration = 0.025;
      break;
    case 'triplet':
      frequency = isAccent ? 1100 : 750;
      duration = 0.02;
      break;
    case 'sixteenth':
      frequency = isAccent ? 900 : 600;
      duration = 0.015;
      volume = (isAccent ? 0.6 : 0.4) * globalVolume;
      break;
    // quarter is default
  }
  
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(volume, now);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);
  
  oscillator.start(now);
  oscillator.stop(now + duration);
}

export function playRestBeat(_bpm: number = 120) {
  const ctx = initAudioContext();
  if (!ctx) return;
  
  const now = ctx.currentTime;
  
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  const frequency = 400;
  const duration = 0.02;
  const volume = 0.2 * globalVolume;
  
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(volume, now);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);
  
  oscillator.start(now);
  oscillator.stop(now + duration);
}

export function resumeAudioContext() {
  const ctx = initAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume();
  }
}

export function getAudioContext(): AudioContext | null {
  return audioContext;
}

export function ensureAudioContext(): AudioContext | null {
  return initAudioContext();
}

export function getVolume(): number {
  return globalVolume;
}

export function setVolume(v: number) {
  globalVolume = Math.max(0, Math.min(1, v));
  localStorage.setItem('metronomeVolume', String(globalVolume));
}

try {
  const saved = localStorage.getItem('metronomeVolume');
  if (saved !== null) globalVolume = Math.max(0, Math.min(1, parseFloat(saved)));
} catch { /* ignore */ }