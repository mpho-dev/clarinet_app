import { useState, useCallback, useEffect, useRef } from 'react';
import { loadSessions, saveSession, getTodayTotal, getWeekTotal, getStreak, getTotalSessions } from '../data/sessionStore';
import type { PracticeSession } from '../data/sessionStore';

export function usePracticeTimer() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [sessions, setSessions] = useState<PracticeSession[]>(() => loadSessions());

  const startTimeRef = useRef(0);
  const intervalRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (isRunning) return;
    startTimeRef.current = Date.now();
    elapsedRef.current = 0;
    setElapsed(0);
    setIsRunning(true);

    intervalRef.current = window.setInterval(() => {
      elapsedRef.current = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsed(elapsedRef.current);
    }, 1000);
  }, [isRunning]);

  const stop = useCallback(() => {
    if (!isRunning) return;
    clearTimer();

    const finalElapsed = elapsedRef.current;
    if (finalElapsed >= 60) {
      const session: PracticeSession = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        startTime: startTimeRef.current,
        duration: finalElapsed,
      };
      saveSession(session);
      setSessions(loadSessions());
    }

    setIsRunning(false);
    setElapsed(0);
    elapsedRef.current = 0;
  }, [isRunning, clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const formatDuration = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  const todayTotal = getTodayTotal(sessions);
  const weekTotal = getWeekTotal(sessions);
  const streak = getStreak(sessions);
  const totalSessions = getTotalSessions(sessions);

  return {
    isRunning,
    elapsed,
    sessions,
    todayTotal,
    weekTotal,
    streak,
    totalSessions,
    start,
    stop,
    formatTime,
    formatDuration,
  };
}
