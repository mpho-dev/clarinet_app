import { useState, useCallback, useRef, useMemo } from 'react';
import { fingerings } from '../data/fingerings';
import type { Register } from '../types';

interface QuizConfig {
  registers: Register[];
}

interface QuizScore {
  correct: number;
  total: number;
  streak: number;
  bestStreak: number;
  perRegister: Record<Register, { correct: number; total: number }>;
}

interface QuizQuestion {
  noteName: string;
  pressedKeys: string[];
  options: string[];
  correctIndex: number;
  register: Register;
  hasAlternatives: boolean;
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function pickDistractors(correctNote: string, register: Register, count: number): string[] {
  const candidates = fingerings
    .filter(n => n.register === register && n.note !== correctNote)
    .map(n => n.note);

  const shuffled = shuffleArray(candidates);
  return shuffled.slice(0, count);
}

const defaultConfig: QuizConfig = {
  registers: ['chalumeau', 'clarion', 'altissimo'],
};

export function useQuizState(config: QuizConfig = defaultConfig) {
  const [isActive, setIsActive] = useState(false);
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<QuizScore>(() => ({
    correct: 0,
    total: 0,
    streak: 0,
    bestStreak: 0,
    perRegister: {
      chalumeau: { correct: 0, total: 0 },
      clarion: { correct: 0, total: 0 },
      altissimo: { correct: 0, total: 0 },
    },
  }));

  const configRef = useRef(config);
  configRef.current = config;

  const validNotes = useMemo(
    () => fingerings.filter(n => config.registers.includes(n.register)),
    [config.registers]
  );

  const generateQuestion = useCallback(() => {
    if (validNotes.length === 0) return;

    const idx = Math.floor(Math.random() * validNotes.length);
    const note = validNotes[idx];

    const distractors = pickDistractors(note.note, note.register, 3);

    const options = shuffleArray([note.note, ...distractors]);
    const correctIndex = options.indexOf(note.note);

    setQuestion({
      noteName: note.note,
      pressedKeys: note.keys,
      options,
      correctIndex,
      register: note.register,
      hasAlternatives: !!note.alternatives && note.alternatives.length > 0,
    });
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, [validNotes]);

  const startQuiz = useCallback(() => {
    setIsActive(true);
    setScore({
      correct: 0,
      total: 0,
      streak: 0,
      bestStreak: 0,
      perRegister: {
        chalumeau: { correct: 0, total: 0 },
        clarion: { correct: 0, total: 0 },
        altissimo: { correct: 0, total: 0 },
      },
    });
    generateQuestion();
  }, [generateQuestion]);

  const answer = useCallback((selection: string) => {
    if (!question || selectedAnswer !== null) return;

    const correct = selection === question.noteName;
    setSelectedAnswer(selection);
    setIsCorrect(correct);

    setScore(prev => {
      const newStreak = correct ? prev.streak + 1 : 0;
      return {
        correct: prev.correct + (correct ? 1 : 0),
        total: prev.total + 1,
        streak: newStreak,
        bestStreak: Math.max(prev.bestStreak, newStreak),
        perRegister: {
          ...prev.perRegister,
          [question.register]: {
            correct: prev.perRegister[question.register].correct + (correct ? 1 : 0),
            total: prev.perRegister[question.register].total + 1,
          },
        },
      };
    });
  }, [question, selectedAnswer]);

  const nextQuestion = useCallback(() => {
    generateQuestion();
  }, [generateQuestion]);

  const stopQuiz = useCallback(() => {
    setIsActive(false);
    setQuestion(null);
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, []);

  return {
    isActive,
    question,
    selectedAnswer,
    isCorrect,
    score,
    startQuiz,
    answer,
    nextQuestion,
    stopQuiz,
  };
}
