export interface PracticeSession {
  id: string;
  date: string;
  startTime: number;
  duration: number;
}

const STORAGE_KEY = 'practiceSessions';

export function loadSessions(): PracticeSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSession(session: PracticeSession) {
  const sessions = loadSessions();
  sessions.push(session);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function getTodayTotal(sessions: PracticeSession[]): number {
  const today = new Date().toISOString().split('T')[0];
  return sessions
    .filter(s => s.date === today)
    .reduce((sum, s) => sum + s.duration, 0);
}

export function getWeekTotal(sessions: PracticeSession[]): number {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const startTs = startOfWeek.getTime();

  return sessions
    .filter(s => s.startTime >= startTs)
    .reduce((sum, s) => sum + s.duration, 0);
}

export function getStreak(sessions: PracticeSession[]): number {
  const uniqueDays = new Set(sessions.map(s => s.date));
  if (uniqueDays.size === 0) return 0;

  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    if (uniqueDays.has(key)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function getTotalSessions(sessions: PracticeSession[]): number {
  return sessions.length;
}
