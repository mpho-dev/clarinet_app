import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import type { ScaleType, ScaleDirection, LoopMode, ScaleNote, KeyId } from '../types';
import { scales, getScaleNotes } from '../data/scales';
import { getNoteByName } from '../data/fingerings';
import { METRONOME_ROOT_NOTES, DEFAULT_SCALE_ROOT } from '../data/notes';

export function useScalePractice() {
  const [enabled, setEnabled] = useState(false);
  const [rootNote, setRootNote] = useState(DEFAULT_SCALE_ROOT);
  const [scaleType, setScaleType] = useState<ScaleType>('major');
  const [playBeats, setPlayBeats] = useState(4);
  const [restBeats, setRestBeats] = useState(4);
  const [scaleDirection, setScaleDirection] = useState<ScaleDirection>('up');
  const [loopMode, setLoopMode] = useState<LoopMode>('endless');
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const [isRest, setIsRest] = useState(false);
  const [beatsPlayedForNote, setBeatsPlayedForNote] = useState(0);

  const directionRef = useRef<'up' | 'down'>('up');
  const currentNoteRef = useRef(0);
  const beatsPlayedRef = useRef(0);
  const isRestRef = useRef(false);
  const loopCountRef = useRef(0);
  const playBeatsRef = useRef(playBeats);
  const restBeatsRef = useRef(restBeats);
  const scaleDirectionRef = useRef(scaleDirection);
  const loopModeRef = useRef(loopMode);
  const stopPlayingRef = useRef(false);

  useEffect(() => { playBeatsRef.current = playBeats; }, [playBeats]);
  useEffect(() => { restBeatsRef.current = restBeats; }, [restBeats]);
  useEffect(() => { scaleDirectionRef.current = scaleDirection; }, [scaleDirection]);
  useEffect(() => { loopModeRef.current = loopMode; }, [loopMode]);

  const scaleNotes = useMemo(
    () => getScaleNotes(rootNote, scales.find(s => s.type === scaleType)?.intervals || [0, 2, 4, 5, 7, 9, 11, 12]),
    [rootNote, scaleType]
  );

  const getCurrentScaleNote = useCallback((): ScaleNote | null => {
    if (!scaleNotes.length) return null;
    return scaleNotes[currentNoteRef.current];
  }, [scaleNotes]);

const getPressedKeys = useCallback((): KeyId[] => {
    if (!enabled || isRestRef.current) return [];
    const note = getCurrentScaleNote();
    if (!note) return [];
    const noteData = getNoteByName(note.note);
    return noteData?.keys || [];
  }, [enabled, getCurrentScaleNote]);

  const advanceToNextNote = useCallback(() => {
    const noteCount = scaleNotes.length;
    if (noteCount === 0) return;

    let newIdx = currentNoteRef.current;
    const currentDir = directionRef.current;
    const dir = scaleDirectionRef.current;

    if (dir === 'both') {
      if (currentDir === 'up') {
        if (newIdx >= noteCount - 1) {
          directionRef.current = 'down';
          newIdx = newIdx - 1;
        } else {
          newIdx = newIdx + 1;
        }
      } else {
        if (newIdx <= 0) {
          directionRef.current = 'up';
          newIdx = newIdx + 1;
        } else {
          newIdx = newIdx - 1;
        }
      }
    } else if (dir === 'up') {
      if (newIdx >= noteCount - 1) {
        if (loopModeRef.current === 'endless') {
          newIdx = 0;
        } else {
          loopCountRef.current -= 1;
          if (loopCountRef.current <= 0) {
            stopPlayingRef.current = true;
            return;
          }
          newIdx = 0;
        }
      } else {
        newIdx = newIdx + 1;
      }
    } else {
      if (newIdx <= 0) {
        if (loopModeRef.current === 'endless') {
          newIdx = noteCount - 1;
        } else {
          loopCountRef.current -= 1;
          if (loopCountRef.current <= 0) {
            stopPlayingRef.current = true;
            return;
          }
          newIdx = noteCount - 1;
        }
      } else {
        newIdx = newIdx - 1;
      }
    }

    currentNoteRef.current = newIdx;
    setCurrentNoteIndex(newIdx);
    setBeatsPlayedForNote(0);
  }, [scaleNotes.length]);

  const advanceToNextNoteRef = useRef(advanceToNextNote);
  useEffect(() => { advanceToNextNoteRef.current = advanceToNextNote; }, [advanceToNextNote]);

  const handleBeat = useCallback((_beatNumber: number, _beatsPerMeasure: number) => {
    if (!enabled || stopPlayingRef.current) return;

    if (!isRestRef.current) {
      beatsPlayedRef.current += 1;
      const newBeatsPlayed = beatsPlayedRef.current;

      if (newBeatsPlayed >= playBeatsRef.current) {
        if (restBeatsRef.current > 0) {
          isRestRef.current = true;
          setIsRest(true);
          beatsPlayedRef.current = 0;
          setBeatsPlayedForNote(0);
        } else {
          advanceToNextNoteRef.current();
          beatsPlayedRef.current = 0;
          setBeatsPlayedForNote(0);
        }
      } else {
        setBeatsPlayedForNote(newBeatsPlayed);
      }
    } else {
      beatsPlayedRef.current += 1;
      const newRestBeats = beatsPlayedRef.current;
      if (newRestBeats >= restBeatsRef.current) {
        isRestRef.current = false;
        setIsRest(false);
        advanceToNextNoteRef.current();
        beatsPlayedRef.current = 0;
        setBeatsPlayedForNote(0);
      } else {
        setBeatsPlayedForNote(newRestBeats);
      }
    }
  }, [enabled]);

  const handleBeatRef = useRef(handleBeat);
  useEffect(() => { handleBeatRef.current = handleBeat; }, [handleBeat]);

  const resetScalePractice = useCallback(() => {
    currentNoteRef.current = 0;
    directionRef.current = 'up';
    beatsPlayedRef.current = 0;
    isRestRef.current = false;
    stopPlayingRef.current = false;
    setCurrentNoteIndex(0);
    setIsRest(false);
    setBeatsPlayedForNote(0);
  }, []);

  const setScaleDirectionAndReset = useCallback((dir: ScaleDirection) => {
    setScaleDirection(dir);
    if (dir === 'down') {
      currentNoteRef.current = Math.max(0, scaleNotes.length - 1);
      setCurrentNoteIndex(Math.max(0, scaleNotes.length - 1));
    } else {
      currentNoteRef.current = 0;
      setCurrentNoteIndex(0);
    }
    directionRef.current = dir === 'down' ? 'down' : 'up';
  }, [scaleNotes.length]);

  useEffect(() => {
    if (loopMode === 'endless') loopCountRef.current = 0;
    else if (loopMode === 'once') loopCountRef.current = 1;
    else if (loopMode === 'twice') loopCountRef.current = 2;
    else if (loopMode === 'thrice') loopCountRef.current = 3;
  }, [loopMode]);

  const currentScaleNote = getCurrentScaleNote();
  const pressedKeys = getPressedKeys();
  const rootNotes = METRONOME_ROOT_NOTES;
  const availableScales = scales;

  return {
    enabled,
    setEnabled: (val: boolean) => {
      if (val) resetScalePractice();
      setEnabled(val);
    },
    rootNote,
    setRootNote: (note: string) => {
      setRootNote(note);
      resetScalePractice();
    },
    scaleType,
    setScaleType: (type: ScaleType) => {
      setScaleType(type);
      resetScalePractice();
    },
    playBeats, setPlayBeats,
    restBeats, setRestBeats,
    scaleDirection,
    setScaleDirection: setScaleDirectionAndReset,
    loopMode, setLoopMode,
    currentNoteIndex,
    isRest,
    beatsPlayedForNote,
    scaleNotes,
    rootNotes,
    availableScales,
    currentScaleNote,
    pressedKeys,
    handleBeatRef,
    isRestRef,
    stopPlayingRef,
    resetScalePractice,
  };
}
