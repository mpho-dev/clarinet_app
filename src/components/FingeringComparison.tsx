import { useState, useMemo } from 'react';
import { ClarinetDiagram } from './ClarinetDiagram';
import { getNoteByName, getNotesByRegister } from '../data/fingerings';
import { playNote } from '../data/audio';
import { REGISTER_OPTIONS } from '../data/registers';
import type { Register, KeyId } from '../types';
import { SpeakerWaveIcon, XMarkIcon } from '@heroicons/react/24/outline';

export function FingeringComparison({ onClose }: { onClose?: () => void }) {
  const [register1, setRegister1] = useState<Register>('chalumeau');
  const [register2, setRegister2] = useState<Register>('clarion');
  const [note1, setNote1] = useState('E3');
  const [note2, setNote2] = useState('B4');

  const notes1 = useMemo(() => getNotesByRegister(register1).map(n => n.note), [register1]);
  const notes2 = useMemo(() => getNotesByRegister(register2).map(n => n.note), [register2]);

  const data1 = useMemo(() => getNoteByName(note1), [note1]);
  const data2 = useMemo(() => getNoteByName(note2), [note2]);

  const keys1 = (data1?.keys || []) as KeyId[];
  const keys2 = (data2?.keys || []) as KeyId[];

  const name1 = note1.replace(/\d/g, '');
  const oct1 = note1.replace(/[A-G][#b]?/g, '');
  const name2 = note2.replace(/\d/g, '');
  const oct2 = note2.replace(/[A-G][#b]?/g, '');

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-primary-light dark:text-primary-dark">
          Fingering Comparison
        </h3>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-secondary-light dark:text-secondary-dark">
            <XMarkIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Note 1 */}
        <div className="card p-3 space-y-2">
          <div className="flex gap-1">
            {REGISTER_OPTIONS.map(r => (
              <button
                key={r.value}
                onClick={() => { setRegister1(r.value); setNote1(notes1[0] || 'E3'); }}
                className={`px-2 py-0.5 rounded text-[9px] font-medium transition-colors ${
                  register1 === r.value
                    ? 'bg-accent-light dark:bg-accent-dark text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <select
            value={note1}
            onChange={e => setNote1(e.target.value)}
            className="select-field text-xs py-2"
          >
            {notes1.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-primary-light dark:text-primary-dark">{name1}</span>
              <span className="text-xs text-secondary-light dark:text-secondary-dark">{oct1}</span>
            </div>
            <button
              onClick={() => playNote(note1, 0.5, 'triangle')}
              className="w-7 h-7 rounded-full bg-accent-light/10 dark:bg-accent-dark/10 flex items-center justify-center text-accent-light dark:text-accent-dark"
            >
              <SpeakerWaveIcon className="w-3.5 h-3.5" />
            </button>
          </div>
          <ClarinetDiagram pressedKeys={keys1} />
        </div>

        {/* Note 2 */}
        <div className="card p-3 space-y-2">
          <div className="flex gap-1">
            {REGISTER_OPTIONS.map(r => (
              <button
                key={r.value}
                onClick={() => { setRegister2(r.value); setNote2(notes2[0] || 'B4'); }}
                className={`px-2 py-0.5 rounded text-[9px] font-medium transition-colors ${
                  register2 === r.value
                    ? 'bg-accent-light dark:bg-accent-dark text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <select
            value={note2}
            onChange={e => setNote2(e.target.value)}
            className="select-field text-xs py-2"
          >
            {notes2.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-primary-light dark:text-primary-dark">{name2}</span>
              <span className="text-xs text-secondary-light dark:text-secondary-dark">{oct2}</span>
            </div>
            <button
              onClick={() => playNote(note2, 0.5, 'triangle')}
              className="w-7 h-7 rounded-full bg-accent-light/10 dark:bg-accent-dark/10 flex items-center justify-center text-accent-light dark:text-accent-dark"
            >
              <SpeakerWaveIcon className="w-3.5 h-3.5" />
            </button>
          </div>
          <ClarinetDiagram pressedKeys={keys2} />
        </div>
      </div>

      {data1?.description && data2?.description && (
        <div className="card p-3 text-xs text-secondary-light dark:text-secondary-dark space-y-1">
          <p><span className="font-medium text-primary-light dark:text-primary-dark">{note1}:</span> {data1.description}</p>
          <p><span className="font-medium text-primary-light dark:text-primary-dark">{note2}:</span> {data2.description}</p>
        </div>
      )}
    </div>
  );
}
