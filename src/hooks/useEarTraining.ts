import { useState, useCallback, useRef, useMemo } from 'react';
import { fingerings } from '../data/fingerings';
import { playNote, playInterval } from '../data/audio';
import { NOTE_NAMES } from '../data/notes';
import type { Register } from '../types';

type TrainingMode = 'notes' | 'intervals';

interface EarTrainingConfig {
  registers: Register[];
  mode: TrainingMode;
}

interface Score {
  correct: number;
  total: number;
  streak: number;
  bestStreak: number;
}

interface Question {
  type: TrainingMode;
  correctAnswer: string;
  options: string[];
  played: string[];
}

const INTERVALS: { name: string; semitones: number }[] = [
  { name: 'Minor 2nd', semitones: 1 },
  { name: 'Major 2nd', semitones: 2 },
  { name: 'Minor 3rd', semitones: 3 },
  { name: 'Major 3rd', semitones: 4 },
  { name: 'Perfect 4th', semitones: 5 },
  { name: 'Tritone', semitones: 6 },
  { name: 'Perfect 5th', semitones: 7 },
  { name: 'Minor 6th', semitones: 8 },
  { name: 'Major 6th', semitones: 9 },
  { name: 'Minor 7th', semitones: 10 },
  { name: 'Major 7th', semitones: 11 },
  { name: 'Octave', semitones: 12 },
];

function shuffleArray<T>(arr: T[]): T[] {
  const s = [...arr];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
}

function pickIntervalName(semitones: number): string {
  return INTERVALS.find(i => i.semitones === semitones)?.name || `${semitones} semitones`;
}

const defaultConfig: EarTrainingConfig = {
  registers: ['chalumeau'],
  mode: 'notes',
};

export function useEarTraining(config: EarTrainingConfig = defaultConfig) {
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<TrainingMode>(config.mode);
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<Score>({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
  const [canPlay, setCanPlay] = useState(true);

  const configRef = useRef(config);
  configRef.current = config;

  const validNotes = useMemo(
    () => fingerings.filter(n => config.registers.includes(n.register)).map(n => n.note),
    [config.registers]
  );

  const generateQuestion = useCallback(() => {
    if (validNotes.length < 2) return;

    if (mode === 'notes') {
      const correct = validNotes[Math.floor(Math.random() * validNotes.length)];
      const distractors = shuffleArray(validNotes.filter(n => n !== correct)).slice(0, 3);
      const options = shuffleArray([correct, ...distractors]);

      setQuestion({
        type: 'notes',
        correctAnswer: correct,
        options,
        played: [correct],
      });
    } else {
      const rootIdx = Math.floor(Math.random() * validNotes.length);
      const root = validNotes[rootIdx];
      const rootMatch = root.match(/^([A-G][#b]?)(\d+)$/);
      if (!rootMatch) return;

      const rootName = rootMatch[1];
      const rootOctave = parseInt(rootMatch[2]);
      const rootIndex = NOTE_NAMES.indexOf(rootName);

      const intervalOptions = [3, 4, 5, 7, 8, 12];
      const interval = intervalOptions[Math.floor(Math.random() * intervalOptions.length)];

      const targetIndex = (rootIndex + interval) % 12;
      const targetOctave = rootOctave + Math.floor((rootIndex + interval) / 12);
      const target = `${NOTE_NAMES[targetIndex]}${targetOctave}`;

      const intervalName = pickIntervalName(interval);
      const otherIntervals = intervalOptions.filter(i => i !== interval).map(i => pickIntervalName(i));
      const wrongOptions = shuffleArray(otherIntervals).slice(0, 3);
      const options = shuffleArray([intervalName, ...wrongOptions]);

      setQuestion({
        type: 'intervals',
        correctAnswer: intervalName,
        options,
        played: [root, target],
      });
    }

    setSelectedAnswer(null);
    setIsCorrect(null);
    setCanPlay(true);
  }, [validNotes, mode]);

  const playCurrent = useCallback(() => {
    if (!question || !canPlay) return;
    setCanPlay(false);
    setTimeout(() => setCanPlay(true), 1000);

    if (question.type === 'notes') {
      playNote(question.correctAnswer, 0.6, 'sine');
    } else {
      playInterval(question.played[0], question.played[1], 0.5);
    }
  }, [question, canPlay]);

  const startTraining = useCallback(() => {
    setIsActive(true);
    setScore({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
    generateQuestion();
  }, [generateQuestion]);

  const answer = useCallback((selection: string) => {
    if (!question || selectedAnswer !== null) return;

    const correct = selection === question.correctAnswer;
    setSelectedAnswer(selection);
    setIsCorrect(correct);

    setScore(prev => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
      streak: correct ? prev.streak + 1 : 0,
      bestStreak: Math.max(prev.bestStreak, correct ? prev.streak + 1 : 0),
    }));
  }, [question, selectedAnswer]);

  const nextQuestion = useCallback(() => {
    generateQuestion();
  }, [generateQuestion]);

  const stopTraining = useCallback(() => {
    setIsActive(false);
    setQuestion(null);
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, []);

  const switchMode = useCallback((newMode: TrainingMode) => {
    setMode(newMode);
    if (isActive) generateQuestion();
  }, [isActive, generateQuestion]);

  return {
    isActive,
    mode, switchMode,
    question,
    selectedAnswer,
    isCorrect,
    score,
    canPlay,
    startTraining,
    playCurrent,
    answer,
    nextQuestion,
    stopTraining,
    availableModes: ['notes', 'intervals'] as TrainingMode[],
  };
}
