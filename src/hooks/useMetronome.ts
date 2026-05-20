import { useState, useEffect, useRef, useCallback } from 'react';
import { resumeAudioContext, getAudioContext } from '../data/metronome';
import type { TimeSignature, Subdivision } from '../types';

const beatsPerMeasureMap: Record<TimeSignature, number> = {
  '4/4': 4,
  '3/4': 3,
  '2/4': 2,
  '6/8': 6,
  '5/8': 5,
  '7/8': 7,
  '5/4': 5,
};

export function useMetronome(onTick?: (beatNumber: number, beatsPerMeasure: number, isAccent: boolean) => void) {
  const [bpm, setBpmInternal] = useState(120);
  const setBpm = useCallback((value: number) => {
    setBpmInternal(Math.max(40, Math.min(240, value)));
  }, []);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [timeSignature, setTimeSignature] = useState<TimeSignature>('4/4');
  const [subdivision, setSubdivision] = useState<Subdivision>('quarter');

  const beatsPerMeasure = beatsPerMeasureMap[timeSignature] ?? 4;

  const schedulerRef = useRef<number | null>(null);
  const nextTickTimeRef = useRef(0);
  const currentBeatRef = useRef(0);
  const bpmRef = useRef(bpm);
  const subdivisionRef = useRef(subdivision);
  const beatsPerMeasureRef = useRef(beatsPerMeasure);
  const isPlayingRef = useRef(false);
  const onTickRef = useRef(onTick);
  const tapTimesRef = useRef<number[]>([]);

  useEffect(() => { bpmRef.current = bpm; }, [bpm]);
  useEffect(() => { subdivisionRef.current = subdivision; }, [subdivision]);
  useEffect(() => { beatsPerMeasureRef.current = beatsPerMeasure; }, [beatsPerMeasure]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { onTickRef.current = onTick; }, [onTick]);

  const stopScheduler = useCallback(() => {
    if (schedulerRef.current !== null) {
      clearTimeout(schedulerRef.current);
      schedulerRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    if (!isPlayingRef.current) return;

    const ctx = getAudioContext();
    if (!ctx) {
      setIsPlaying(false);
      if (schedulerRef.current !== null) {
        clearTimeout(schedulerRef.current);
        schedulerRef.current = null;
      }
      currentBeatRef.current = 0;
      setCurrentBeat(0);
      return;
    }

    const beat = currentBeatRef.current;
    const isAccent = beat === 1;

    setCurrentBeat(beat);
    onTickRef.current?.(beat, beatsPerMeasureRef.current, isAccent);

    currentBeatRef.current = (beat % beatsPerMeasureRef.current) + 1;

    const interval = 60 / bpmRef.current;
    nextTickTimeRef.current += interval;

    let delay = (nextTickTimeRef.current - ctx.currentTime) * 1000;
    if (delay < 0) {
      nextTickTimeRef.current = ctx.currentTime + interval;
      delay = interval * 1000;
    }

    schedulerRef.current = window.setTimeout(tick, Math.max(1, delay));
  }, []);

  const handleStart = useCallback(() => {
    resumeAudioContext();
    const ctx = getAudioContext();
    if (!ctx) return;

    nextTickTimeRef.current = ctx.currentTime;
    currentBeatRef.current = 1;
    setCurrentBeat(0);
    setIsPlaying(true);

    schedulerRef.current = window.setTimeout(tick, 0);
  }, [tick]);

  const handleStop = useCallback(() => {
    setIsPlaying(false);
    stopScheduler();
    currentBeatRef.current = 0;
    setCurrentBeat(0);
  }, [stopScheduler]);

  const handleTapTempo = useCallback(() => {
    const now = Date.now();
    tapTimesRef.current.push(now);
    if (tapTimesRef.current.length > 4) {
      tapTimesRef.current = tapTimesRef.current.slice(-4);
    }
    if (tapTimesRef.current.length >= 2) {
      const intervals: number[] = [];
      for (let i = 1; i < tapTimesRef.current.length; i++) {
        intervals.push(tapTimesRef.current[i] - tapTimesRef.current[i - 1]);
      }
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      if (avg > 0) {
        const newBpm = Math.round(60000 / avg);
        setBpm(newBpm);
      }
    }
    setTimeout(() => {
      if (tapTimesRef.current.length > 0 && Date.now() - tapTimesRef.current[tapTimesRef.current.length - 1] > 2000) {
        tapTimesRef.current = [];
      }
    }, 2000);
  }, [setBpm]);

  useEffect(() => {
    return () => stopScheduler();
  }, [stopScheduler]);

  return {
    bpm, setBpm,
    isPlaying,
    currentBeat,
    beatsPerMeasure,
    timeSignature, setTimeSignature,
    subdivision, setSubdivision,
    handleStart, handleStop,
    handleTapTempo,
  };
}
