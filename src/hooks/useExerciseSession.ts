import { useState, useCallback, useEffect, useRef } from 'react';
import type { PracticeExercise, ExerciseStep } from '../data/exercises';
import { exercises } from '../data/exercises';
import { playNote } from '../data/audio';
import { getNoteByName } from '../data/fingerings';
import type { KeyId } from '../types';

export type SessionPhase = 'idle' | 'active' | 'step' | 'complete';

export interface SessionState {
  phase: SessionPhase;
  exercise: PracticeExercise | null;
  currentStepIndex: number;
  stepTimeRemaining: number;
  isStepComplete: boolean;
}

export function useExerciseSession() {
  const [state, setState] = useState<SessionState>({
    phase: 'idle',
    exercise: null,
    currentStepIndex: 0,
    stepTimeRemaining: 0,
    isStepComplete: false,
  });

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const getStepKeys = useCallback((step: ExerciseStep): KeyId[] => {
    if (step.keys && step.keys.length > 0) {
      return step.keys as KeyId[];
    }
    if (step.note) {
      const noteData = getNoteByName(step.note);
      return noteData?.keys || [];
    }
    return [];
  }, []);

  const advanceStep = useCallback(() => {
    setState(prev => {
      if (!prev.exercise) return prev;

      const nextIndex = prev.currentStepIndex + 1;
      if (nextIndex >= prev.exercise.steps.length) {
        clearTimer();
        return { ...prev, phase: 'complete', currentStepIndex: nextIndex, isStepComplete: true };
      }

      const nextStep = prev.exercise.steps[nextIndex];
      return {
        ...prev,
        phase: 'step',
        currentStepIndex: nextIndex,
        stepTimeRemaining: nextStep.duration || 0,
        isStepComplete: false,
      };
    });
  }, [clearTimer]);

  const startTimerForStep = useCallback((duration: number) => {
    clearTimer();

    if (duration <= 0) {
      setState(prev => ({ ...prev, isStepComplete: true }));
      return;
    }

    startTimeRef.current = Date.now();

    timerRef.current = window.setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, duration - Math.round(elapsed));

      setState(prev => {
        if (remaining <= 0) {
          return { ...prev, stepTimeRemaining: 0, isStepComplete: true };
        }
        return { ...prev, stepTimeRemaining: remaining };
      });
    }, 200);
  }, [clearTimer]);

  const startExercise = useCallback((exerciseId: string) => {
    const exercise = exercises.find(e => e.id === exerciseId);
    if (!exercise) return;

    clearTimer();
    const firstStep = exercise.steps[0];

    setState({
      phase: 'active',
      exercise,
      currentStepIndex: 0,
      stepTimeRemaining: firstStep.duration || 0,
      isStepComplete: false,
    });
  }, [clearTimer]);

  useEffect(() => {
    if (state.phase === 'active') {
      const step = state.exercise?.steps[state.currentStepIndex];
      if (step) {
        if (step.type === 'fingering' && step.note) {
          playNote(step.note, 1.0, 'sine');
        }
        startTimerForStep(step.duration || 0);
      }
    }

    return () => clearTimer();
  }, [state.phase, state.currentStepIndex, state.exercise, startTimerForStep, clearTimer]);

  const completeStep = useCallback(() => {
    if (state.isStepComplete) {
      advanceStep();
    }
  }, [state.isStepComplete, advanceStep]);

  const skipStep = useCallback(() => {
    clearTimer();
    advanceStep();
  }, [clearTimer, advanceStep]);

  const stopExercise = useCallback(() => {
    clearTimer();
    setState({
      phase: 'idle',
      exercise: null,
      currentStepIndex: 0,
      stepTimeRemaining: 0,
      isStepComplete: false,
    });
  }, [clearTimer]);

  const currentStep = state.exercise?.steps[state.currentStepIndex] || null;
  const totalSteps = state.exercise?.steps.length || 0;
  const currentStepNumber = state.currentStepIndex + 1;
  const progress = totalSteps > 0 ? Math.min(1, state.currentStepIndex / totalSteps) : 0;
  const pressedKeys = currentStep ? getStepKeys(currentStep) : [];

  return {
    state,
    currentStep,
    totalSteps,
    currentStepNumber,
    progress,
    pressedKeys,
    exercises,
    startExercise,
    completeStep,
    skipStep,
    stopExercise,
  };
}
