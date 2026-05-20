export type Register = 'chalumeau' | 'clarion' | 'altissimo';

export type ScaleType = 
  | 'major'
  | 'minor_natural'
  | 'minor_harmonic'
  | 'minor_melodic'
  | 'diminished'
  | 'whole_tone'
  | 'chromatic'
  | 'blues'
  | 'pentatonic_major'
  | 'pentatonic_minor'
  | 'bebop_dominant';

export type KeyId =
  | 'register'
  | 'lthumb'
  | 'l1'
  | 'l2'
  | 'l3'
  | 'lsliver'
  | 'csharp'
  | 'lfsharpcsharp'
  | 'leb'
  | 'lfc'
  | 'rfsharpcsharp'
  | 'reb'
  | 'rgsharpdsharp'
  | 'rfc'
  | 'trill1'
  | 'trill2'
  | 'sidefsharpcsharp'
  | 'sidedsharpasharp'
  | 'r1'
  | 'r2'
  | 'r3'
  | 'rsliver'
  | 'akey'
  | 'aflat';

export interface FingeringAlternative {
  keys: KeyId[];
  name?: string;
}

export interface Note {
  note: string;
  name: string;
  octave: number;
  register: Register;
  keys: KeyId[];
  alternatives?: FingeringAlternative[];
  description?: string;
}

export interface RegisterInfo {
  id: Register;
  name: string;
  description: string;
  startNote: string;
  endNote: string;
}

export interface Scale {
  name: string;
  type: ScaleType;
  intervals: number[];
}

export interface ScaleNote {
  note: string;
  degree: number;
  intervalFromRoot: number;
}

export interface ScaleInRegister {
  rootNote: string;
  register: Register;
  scaleType: ScaleType;
  notes: ScaleNote[];
}

export type TutorialLevel = 'beginner' | 'intermediate' | 'advanced';

export interface TutorialVideo {
  title: string;
  youtubeId: string;
  duration?: string;
}

export interface TutorialSection {
  id: string;
  title: string;
  content: string;
  videos?: TutorialVideo[];
}

export interface TutorialCategory {
  title: string;
  sections: TutorialSection[];
  recommendedBooks: { title: string; author: string }[];
}

export interface TutorialsData {
  beginner: TutorialCategory;
  intermediate: TutorialCategory;
  advanced: TutorialCategory;
}

export type TimeSignature = '4/4' | '3/4' | '2/4' | '6/8' | '5/8' | '7/8' | '5/4';

export type Subdivision = 'quarter' | 'eighth' | 'triplet' | 'sixteenth';

export type ScaleDirection = 'up' | 'down' | 'both';

export type LoopMode = 'endless' | 'once' | 'twice' | 'thrice';

export interface MetronomePreset {
  id: string;
  name: string;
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

export interface MetronomeState {
  bpm: number;
  isPlaying: boolean;
  currentBeat: number;
  timeSignature: TimeSignature;
  beatsPerMeasure: number;
}

export interface ScalePracticeState {
  enabled: boolean;
  rootNote: string;
  scaleType: ScaleType;
  playBeats: number;
  restBeats: number;
  currentNoteIndex: number;
  direction: 'up' | 'down';
  isRest: boolean;
}

export type NoteValue = 'whole' | 'half' | 'quarter' | 'eighth' | 'sixteenth';
export type Accidental = 'sharp' | 'flat' | 'natural';

export interface ClefNote {
  note: string;
  octave: number;
  accidental?: Accidental;
  value?: NoteValue;
  dotted?: boolean;
}

export type TheoryLevel = 'beginner' | 'intermediate';
export type TheoryExerciseType = 'identify-note' | 'place-note' | 'identify-rhythm' | 'match-fingering' | 'fill-measure' | 'identify-line-space' | 'identify-accidental' | 'count-beats';

export interface TheoryExerciseData {
  id: string;
  type: TheoryExerciseType;
  question: string;
  staffNotes?: ClefNote[];
  options?: string[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
  beatCount?: number;
  timeSignature?: string;
}

export interface TheoryLesson {
  id: string;
  title: string;
  content: string;
  exercises: TheoryExerciseData[];
}

export interface TheoryModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: TheoryLevel;
  lessons: TheoryLesson[];
}

export interface TheoryProgressEntry {
  lessonId: string;
  completed: boolean;
  bestScore: number;
  attempts: number;
}

export interface TheoryProgress {
  modulesCompleted: number;
  entries: TheoryProgressEntry[];
}