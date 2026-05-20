import { useState } from 'react';
import type { MetronomePreset, TimeSignature, Subdivision, ScaleType, ScaleDirection, LoopMode } from '../types';

const defaultPresets: MetronomePreset[] = [
  { id: 'slow', name: 'Slow Practice', bpm: 60, timeSignature: '4/4', subdivision: 'quarter', scalePracticeEnabled: false },
  { id: 'fast', name: 'Fast Scales', bpm: 160, timeSignature: '4/4', subdivision: 'eighth', scalePracticeEnabled: false },
  { id: 'performance', name: 'Performance', bpm: 120, timeSignature: '4/4', subdivision: 'quarter', scalePracticeEnabled: false },
];

interface PresetValues {
  bpm: number;
  timeSignature: TimeSignature;
  subdivision: Subdivision;
  scalePracticeEnabled?: boolean;
  rootNote?: string;
  scaleType?: ScaleType;
  playBeats?: number;
  restBeats?: number;
  direction?: ScaleDirection;
  loopMode?: LoopMode;
}

export function usePresets() {
  const [showPresets, setShowPresets] = useState(false);
  const [presets, setPresets] = useState<MetronomePreset[]>(() => {
    try {
      const saved = localStorage.getItem('metronomePresets');
      return saved ? JSON.parse(saved) : defaultPresets;
    } catch {
      return defaultPresets;
    }
  });

  const savePreset = (currentValues: PresetValues, name?: string) => {
    const newPreset: MetronomePreset = {
      id: Date.now().toString(),
      name: name || `BPM ${currentValues.bpm}`,
      bpm: currentValues.bpm,
      timeSignature: currentValues.timeSignature,
      subdivision: currentValues.subdivision,
      scalePracticeEnabled: currentValues.scalePracticeEnabled,
      rootNote: currentValues.rootNote,
      scaleType: currentValues.scaleType,
      playBeats: currentValues.playBeats,
      restBeats: currentValues.restBeats,
      direction: currentValues.direction,
      loopMode: currentValues.loopMode,
    };
    const updated = [...presets, newPreset];
    setPresets(updated);
    localStorage.setItem('metronomePresets', JSON.stringify(updated));
  };

  const deletePreset = (id: string) => {
    const updated = presets.filter(p => p.id !== id);
    setPresets(updated);
    localStorage.setItem('metronomePresets', JSON.stringify(updated));
  };

  return {
    presets,
    showPresets,
    setShowPresets,
    savePreset,
    deletePreset,
  };
}
