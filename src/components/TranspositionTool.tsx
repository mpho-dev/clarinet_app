import { useState, useMemo } from 'react';
import { NOTE_NAMES } from '../data/notes';
import { noteToFrequency } from '../data/audio';
import { playNote } from '../data/audio';
import { SpeakerWaveIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';

const WRITTEN_NOTES: string[] = [];
for (let o = 3; o <= 6; o++) {
  for (const n of NOTE_NAMES) {
    WRITTEN_NOTES.push(`${n}${o}`);
  }
}

function transposeWrittenToConcert(writtenNote: string): string {
  const match = writtenNote.match(/^([A-G][#b]?)(\d+)$/);
  if (!match) return writtenNote;

  const name = match[1];
  const octave = parseInt(match[2]);
  const idx = NOTE_NAMES.indexOf(name);
  if (idx === -1) return writtenNote;

  // Bb clarinet: written down a whole step (2 semitones)
  const concertIdx = (idx - 2 + 12) % 12;
  const concertOctave = octave + Math.floor((idx - 2) / 12) - (idx < 2 ? 1 : 0);
  return `${NOTE_NAMES[concertIdx]}${concertOctave}`;
}

export function TranspositionTool() {
  const [writtenNote, setWrittenNote] = useState('C5');

  const concertNote = useMemo(() => transposeWrittenToConcert(writtenNote), [writtenNote]);

  const writtenFreq = noteToFrequency(writtenNote);
  const concertFreq = noteToFrequency(concertNote);

  const concertName = concertNote.replace(/\d/g, '');
  const concertOct = concertNote.replace(/[A-G][#b]?/g, '');

  return (
    <div className="max-w-lg mx-auto space-y-3">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">TRANSPOSITION</h2>
        <p className="text-sm text-secondary-light dark:text-secondary-dark mt-1">
          Bb Clarinet: Written vs Concert Pitch
        </p>
      </div>

      <div className="card p-4 space-y-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark uppercase tracking-wider">
            Written Note (Clarinet)
          </label>
          <select
            value={writtenNote}
            onChange={e => setWrittenNote(e.target.value)}
            className="select-field text-sm"
          >
            {WRITTEN_NOTES.map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-center">
          <ArrowsRightLeftIcon className="w-6 h-6 text-accent-light dark:text-accent-dark" />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark uppercase tracking-wider">
            Concert Pitch (Sounding)
          </label>
          <div className="flex items-center justify-between p-3 rounded-xl bg-accent-light/5 dark:bg-accent-dark/5 border border-accent-light/20 dark:border-accent-dark/20">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary-light dark:text-primary-dark">
                {concertName}
              </span>
              <span className="text-xl font-medium text-secondary-light dark:text-secondary-dark">
                {concertOct}
              </span>
            </div>
            <button
              onClick={() => playNote(concertNote, 0.6, 'triangle')}
              className="w-9 h-9 rounded-full bg-accent-light/10 dark:bg-accent-dark/10 flex items-center justify-center text-accent-light dark:text-accent-dark hover:bg-accent-light/20 dark:hover:bg-accent-dark/20 transition-all"
            >
              <SpeakerWaveIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <div className="text-[10px] text-secondary-light dark:text-secondary-dark">Written</div>
            <div className="text-sm font-bold text-primary-light dark:text-primary-dark">{writtenFreq.toFixed(1)} Hz</div>
          </div>
          <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <div className="text-[10px] text-secondary-light dark:text-secondary-dark">Concert</div>
            <div className="text-sm font-bold text-primary-light dark:text-primary-dark">{concertFreq.toFixed(1)} Hz</div>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-sm font-semibold text-primary-light dark:text-primary-dark mb-2">Common Transpositions</h3>
        <div className="grid grid-cols-2 gap-1.5 text-xs">
          {['C5', 'D5', 'Eb5', 'F5', 'G5', 'A5', 'Bb5', 'C6'].map(w => (
            <button
              key={w}
              onClick={() => setWrittenNote(w)}
              className={`p-2 rounded-lg text-center transition-colors ${
                writtenNote === w
                  ? 'bg-accent-light dark:bg-accent-dark text-white'
                  : 'bg-gray-50 dark:bg-gray-800/50 text-secondary-light dark:text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div>Written {w}</div>
              <div className="opacity-60">&rarr; {transposeWrittenToConcert(w)}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="card p-4 bg-gradient-to-r from-accent-light/5 to-accent-light/10 dark:from-accent-dark/5 dark:to-accent-dark/10 border border-accent-light/20 dark:border-accent-dark/20">
        <p className="text-xs text-secondary-light dark:text-secondary-dark leading-relaxed">
          <strong className="text-primary-light dark:text-primary-dark">How it works:</strong> The Bb clarinet is a transposing instrument. When you play a written <strong className="text-accent-light dark:text-accent-dark">C</strong>, it sounds as <strong className="text-accent-light dark:text-accent-dark">Bb</strong> (a whole step lower).
          Use this tool to find the correct concert pitch for any written note.
        </p>
      </div>
    </div>
  );
}
