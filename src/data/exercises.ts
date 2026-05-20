import type { KeyId } from '../types';

export type ExerciseStepType = 'instruction' | 'focus' | 'timer' | 'fingering' | 'breath' | 'wait';

export interface ExerciseStep {
  type: ExerciseStepType;
  title: string;
  description?: string;
  duration?: number;
  note?: string;
  keys?: KeyId[];
  instruction?: string;
  tips?: string[];
}

export interface PracticeExercise {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  tutorialSectionId: string;
  steps: ExerciseStep[];
}

export const exercises: PracticeExercise[] = [
  {
    id: 'long-tones',
    title: 'Long Tones',
    subtitle: 'Build your foundation',
    description: 'Develop consistent air support, intonation, and embouchure strength by holding steady notes.',
    icon: '♪',
    level: 'beginner',
    tutorialSectionId: 'long-tones',
    steps: [
      {
        type: 'instruction',
        title: 'Long Tones Practice',
        description: 'Long tones are the foundation of a beautiful clarinet sound. Hold each note steady for the full duration.',
        tips: [
          'Breathe from your diaphragm',
          'Keep your embouchure firm but relaxed',
          'Focus on steady, unwavering pitch',
          'Listen for a pure, clear tone',
        ],
      },
      {
        type: 'fingering',
        title: 'Note: G4',
        instruction: 'Hold this note with steady air for 8 seconds',
        note: 'G4',
        keys: [],
        duration: 8,
        tips: ['This is your open note — no fingers down', 'Focus on consistent air support'],
      },
      {
        type: 'fingering',
        title: 'Note: F4',
        instruction: 'Hold this note with steady air for 8 seconds',
        note: 'F4',
        keys: ['l1'],
        duration: 8,
        tips: ['Keep fingers curved and relaxed'],
      },
      {
        type: 'fingering',
        title: 'Note: E4',
        instruction: 'Hold this note with steady air for 8 seconds',
        note: 'E4',
        keys: ['lthumb', 'l1'],
        duration: 8,
      },
      {
        type: 'fingering',
        title: 'Note: D4',
        instruction: 'Hold this note with steady air for 8 seconds',
        note: 'D4',
        keys: ['lthumb', 'l1', 'l2'],
        duration: 8,
      },
      {
        type: 'fingering',
        title: 'Note: C4',
        instruction: 'Hold this note with steady air for 8 seconds',
        note: 'C4',
        keys: ['lthumb', 'l1', 'l2', 'l3'],
        duration: 8,
      },
    ],
  },
  {
    id: 'breath-support',
    title: 'Breath Support',
    subtitle: 'Master your air',
    description: 'Learn diaphragmatic breathing and steady air control — the foundation of all clarinet playing.',
    icon: '○',
    level: 'beginner',
    tutorialSectionId: 'breath-support',
    steps: [
      {
        type: 'instruction',
        title: 'Breath Support',
        description: 'Air is the foundation of clarinet playing. This exercise trains your diaphragm and steady exhalation.',
        tips: [
          'Stand or sit up straight',
          'Place one hand on your belly',
          'Breathe in through your mouth',
          'Your belly should expand, not your chest',
        ],
      },
      {
        type: 'breath',
        title: 'Breathe In',
        instruction: 'Inhale slowly and deeply through your mouth — fill your belly with air',
        duration: 4,
      },
      {
        type: 'breath',
        title: 'Hold',
        instruction: 'Hold the air — keep your throat open and relaxed',
        duration: 3,
      },
      {
        type: 'breath',
        title: 'Exhale Slowly',
        instruction: 'Exhale steadily through pursed lips — like blowing through the clarinet',
        duration: 6,
        tips: ['Keep the air stream steady', 'Don\'t rush — empty your lungs completely'],
      },
      {
        type: 'wait',
        title: 'Rest',
        instruction: 'Relax and breathe normally',
        duration: 3,
      },
      {
        type: 'breath',
        title: 'Breathe In',
        instruction: 'Inhale deeply from your diaphragm',
        duration: 4,
      },
      {
        type: 'breath',
        title: 'Hold',
        instruction: 'Hold the air — feel your rib cage expanded',
        duration: 4,
      },
      {
        type: 'breath',
        title: 'Exhale Slowly',
        instruction: 'Long, steady exhale — imagine playing a note',
        duration: 8,
        tips: ['Try to make the air stream completely even'],
      },
    ],
  },
  {
    id: 'crossing-break',
    title: 'Crossing the Break',
    subtitle: 'Connect the registers',
    description: 'Practice the transition between chalumeau and clarion registers — one of the most important intermediate techniques.',
    icon: '↕',
    level: 'intermediate',
    tutorialSectionId: 'crossing-break',
    steps: [
      {
        type: 'instruction',
        title: 'Crossing the Break',
        description: 'The "break" is the transition between the chalumeau and clarion registers. Practice smooth transitions with steady air.',
        tips: [
          'Keep your air speed steady',
          'Don\'t pinch or change embouchure',
          'Practice slowly at first',
          'Use a metronome!',
        ],
      },
      {
        type: 'fingering',
        title: 'Note: Bb4 (Chalumeau)',
        instruction: 'Play Bb4, then prepare to add the register key',
        note: 'Bb4',
        keys: ['register', 'akey'],
        duration: 5,
      },
      {
        type: 'fingering',
        title: 'Note: B4 (Clarion)',
        instruction: 'Transition to B4 by adjusting your voicing and air speed',
        note: 'B4',
        keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'reb'],
        duration: 5,
        tips: ['Keep the air moving!', 'Think "AH" to "EE" voicing'],
      },
      {
        type: 'fingering',
        title: 'Note: C5 (Clarion)',
        instruction: 'Play C5 — keep your air support steady',
        note: 'C5',
        keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfc'],
        duration: 5,
      },
    ],
  },
];
