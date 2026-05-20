import { useCallback, useRef, useEffect, useState } from 'react';
import { playClick, playRestBeat, resumeAudioContext, getVolume, setVolume } from '../data/metronome';
import { BeatIndicator } from './BeatIndicator';
import { ClarinetDiagram } from './ClarinetDiagram';
import { ScaleStaffVisualizer } from './ScaleStaffVisualizer';
import { useMetronome } from '../hooks/useMetronome';
import { useScalePractice } from '../hooks/useScalePractice';
import { usePresets } from '../hooks/usePresets';
import type { Subdivision, TimeSignature, ScaleDirection, LoopMode, ScaleType } from '../types';

const timeSignatures: { value: TimeSignature; label: string; beats: number }[] = [
  { value: '4/4', label: '4/4', beats: 4 },
  { value: '3/4', label: '3/4', beats: 3 },
  { value: '2/4', label: '2/4', beats: 2 },
  { value: '6/8', label: '6/8', beats: 6 },
  { value: '5/8', label: '5/8', beats: 5 },
  { value: '7/8', label: '7/8', beats: 7 },
  { value: '5/4', label: '5/4', beats: 5 },
];

const subdivisions: { value: Subdivision; label: string }[] = [
  { value: 'quarter', label: '1/4' },
  { value: 'eighth', label: '1/8' },
  { value: 'triplet', label: 'Triplet' },
  { value: 'sixteenth', label: '1/16' },
];

const directionOptions: { value: ScaleDirection; label: string; icon: string }[] = [
  { value: 'up', label: '\u2191', icon: 'ascending' },
  { value: 'down', label: '\u2193', icon: 'descending' },
  { value: 'both', label: '\u2195', icon: 'both' },
];

const loopOptions: { value: LoopMode; label: string }[] = [
  { value: 'endless', label: '\u221E' },
  { value: 'once', label: '1\u00D7' },
  { value: 'twice', label: '2\u00D7' },
  { value: 'thrice', label: '3\u00D7' },
];

export function MetronomeView() {
  const scalePractice = useScalePractice();
  const presets = usePresets();

  const onTick = useCallback((beat: number, _beatsPerMeasure: number, isAccent: boolean) => {
    scalePractice.handleBeatRef.current(beat, _beatsPerMeasure);

    if (scalePractice.stopPlayingRef.current) {
      scalePractice.resetScalePractice();
      return;
    }

    if (scalePractice.isRestRef.current) {
      playRestBeat(bpmRef.current);
    } else {
      playClick(isAccent, bpmRef.current, subdivisionRef.current);
    }
    // Refs used: handleBeatRef, stopPlayingRef, isRestRef, resetScalePractice
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const metronome = useMetronome(onTick);
  const { handleStart: mHandleStart, handleStop: mHandleStop } = metronome;
  const { resetScalePractice } = scalePractice;

  const [sliderBpm, setSliderBpm] = useState(metronome.bpm);
  const [volume, setVolumeState] = useState(getVolume());
  const bpmTimeoutRef = useRef<number | null>(null);
  const bpmRef = useRef(metronome.bpm);
  const subdivisionRef = useRef<Subdivision>(metronome.subdivision);

  const handleBpmSlider = (value: number) => {
    setSliderBpm(value);
    if (bpmTimeoutRef.current !== null) clearTimeout(bpmTimeoutRef.current);
    bpmTimeoutRef.current = window.setTimeout(() => metronome.setBpm(value), 40);
  };

  useEffect(() => {
    if (!metronome.isPlaying) setSliderBpm(metronome.bpm);
  }, [metronome.bpm, metronome.isPlaying]);

  useEffect(() => {
    return () => { if (bpmTimeoutRef.current !== null) clearTimeout(bpmTimeoutRef.current); };
  }, []);

  useEffect(() => { bpmRef.current = metronome.bpm; }, [metronome.bpm]);
  useEffect(() => { subdivisionRef.current = metronome.subdivision; }, [metronome.subdivision]);

  const handleStart = useCallback(() => {
    resumeAudioContext();
    mHandleStart();
  }, [mHandleStart]);

  const handleStop = useCallback(() => {
    mHandleStop();
    resetScalePractice();
  }, [mHandleStop, resetScalePractice]);

  const timeSignatureButtonClass = (isActive: boolean) => isActive
    ? "bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-md"
    : "bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-700";

  const pressedKeys = scalePractice.pressedKeys;

  return (
    <div className="max-w-2xl mx-auto space-y-3">
      <div className="text-center">
        <h2 className="text-lg font-semibold text-primary-light dark:text-primary-dark">METRONOME</h2>
      </div>

      <div className="card p-3 space-y-3">
        <BeatIndicator isPlaying={metronome.isPlaying} currentBeat={metronome.currentBeat} beatsPerMeasure={metronome.beatsPerMeasure} bpm={metronome.bpm} />

        <div className="text-center">
          <span className="text-4xl font-bold text-primary-light dark:text-primary-dark tracking-tight">{sliderBpm}</span>
          <span className="text-base text-secondary-light dark:text-secondary-dark ml-2">BPM</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => { const v = Math.max(40, sliderBpm - 5); setSliderBpm(v); metronome.setBpm(v); }}
            className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-all active:scale-95"
          >
            &minus;
          </button>
          <input
            type="range"
            min="40"
            max="240"
            value={sliderBpm}
            onChange={(e) => handleBpmSlider(parseInt(e.target.value))}
            className="slider-track flex-1"
          />
          <button
            onClick={() => { const v = Math.min(240, sliderBpm + 5); setSliderBpm(v); metronome.setBpm(v); }}
            className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-all active:scale-95"
          >
            +
          </button>
        </div>

        <div className="flex justify-center gap-1.5">
          {timeSignatures.map((ts) => (
            <button
              key={ts.value}
              onClick={() => metronome.setTimeSignature(ts.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${timeSignatureButtonClass(metronome.timeSignature === ts.value)}`}
            >
              {ts.label}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark uppercase tracking-wider">Subdivision</label>
          <div className="flex justify-center gap-1.5">
            {subdivisions.map((sub) => (
              <button
                key={sub.value}
                onClick={() => metronome.setSubdivision(sub.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${metronome.subdivision === sub.value
                  ? 'bg-accent-light dark:bg-accent-dark text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-700'}`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <svg className="w-4 h-4 text-secondary-light dark:text-secondary-dark flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.364 8.464a5 5 0 000 7.072M4.05 6.05a8 8 0 000 11.9" />
          </svg>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(volume * 100)}
            onChange={(e) => {
              const v = parseInt(e.target.value) / 100;
              setVolumeState(v);
              setVolume(v);
            }}
            className="slider-track flex-1"
          />
          <svg className="w-5 h-5 text-secondary-light dark:text-secondary-dark flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        </div>

        <div className="flex justify-center gap-3">
          <button
            onClick={handleStart}
            disabled={metronome.isPlaying}
            className={`btn-primary flex items-center gap-1.5 py-2 px-4 text-sm ${metronome.isPlaying ? 'opacity-50' : ''}`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            START
          </button>
          <button
            onClick={handleStop}
            disabled={!metronome.isPlaying}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-1.5 text-sm ${!metronome.isPlaying ? 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark opacity-50 cursor-not-allowed' : 'bg-red-500 text-white hover:bg-red-600 active:scale-95'}`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <rect x="5" y="5" width="10" height="10" rx="1" />
            </svg>
            STOP
          </button>
        </div>

        <div className="flex justify-center gap-3">
          <button
            onClick={metronome.handleTapTempo}
            className="btn-secondary text-xs py-1.5 px-3"
          >
            Tap Tempo
          </button>
          <button
            onClick={() => presets.setShowPresets(!presets.showPresets)}
            className={`btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5 ${presets.showPresets ? 'ring-2 ring-accent-light dark:ring-accent-dark' : ''}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Presets
          </button>
        </div>
      </div>

      {presets.showPresets && (
        <div className="card p-3 space-y-2 animate-fade-in">
          <h3 className="font-semibold text-sm text-primary-light dark:text-primary-dark">Saved Presets</h3>
          <div className="grid grid-cols-1 gap-2">
            {presets.presets.map((preset) => (
              <div
                key={preset.id}
                className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <button
                  onClick={() => {
                    metronome.setBpm(preset.bpm);
                    metronome.setTimeSignature(preset.timeSignature);
                    metronome.setSubdivision(preset.subdivision);
                    if (preset.scalePracticeEnabled !== undefined) {
                      scalePractice.setEnabled(preset.scalePracticeEnabled);
                    }
                    if (preset.rootNote) scalePractice.setRootNote(preset.rootNote);
                    if (preset.scaleType) scalePractice.setScaleType(preset.scaleType);
                    if (preset.playBeats) scalePractice.setPlayBeats(preset.playBeats);
                    if (preset.restBeats) scalePractice.setRestBeats(preset.restBeats);
                    if (preset.direction) scalePractice.setScaleDirection(preset.direction);
                    if (preset.loopMode) scalePractice.setLoopMode(preset.loopMode);
                    presets.setShowPresets(false);
                  }}
                  className="flex-1 text-left"
                >
                  <div className="font-medium text-sm text-primary-light dark:text-primary-dark">{preset.name}</div>
                  <div className="text-[10px] text-secondary-light dark:text-secondary-dark">
                    {preset.bpm} BPM &middot; {preset.timeSignature}
                  </div>
                </button>
                <button
                  onClick={() => presets.deletePreset(preset.id)}
                  className="ml-2 p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                  title="Delete preset"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => {
              presets.savePreset({
                bpm: metronome.bpm,
                timeSignature: metronome.timeSignature,
                subdivision: metronome.subdivision,
                scalePracticeEnabled: scalePractice.enabled,
                rootNote: scalePractice.rootNote,
                scaleType: scalePractice.scaleType,
                playBeats: scalePractice.playBeats,
                restBeats: scalePractice.restBeats,
                direction: scalePractice.scaleDirection,
                loopMode: scalePractice.loopMode,
              });
            }}
            className="w-full py-1.5 text-xs font-medium text-accent-light dark:text-accent-dark hover:bg-accent-light/10 dark:hover:bg-accent-dark/10 rounded-lg transition-colors"
          >
            + Save Current
          </button>
        </div>
      )}

      {scalePractice.enabled && metronome.isPlaying && !scalePractice.isRest && (
        <div className="card p-3 flex justify-center">
          <div className="w-full max-w-[200px]">
            <ClarinetDiagram pressedKeys={pressedKeys} />
          </div>
        </div>
      )}

      <div className="card p-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm text-primary-light dark:text-primary-dark">Scale Practice</span>
          <button
            onClick={() => scalePractice.setEnabled(!scalePractice.enabled)}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${scalePractice.enabled ? 'bg-accent-light dark:bg-accent-dark' : 'bg-gray-200 dark:bg-gray-700'}`}
          >
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${scalePractice.enabled ? 'left-6' : 'left-0.5'}`} />
          </button>
        </div>

        {scalePractice.enabled && (
          <div className="space-y-3 mt-3">
            <div className="flex gap-2">
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark">Root</label>
                <select
                  value={scalePractice.rootNote}
                  onChange={(e) => scalePractice.setRootNote(e.target.value)}
                  className="select-field text-xs"
                >
                  {scalePractice.rootNotes.map(note => (
                    <option key={note} value={note}>{note}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark">Scale</label>
                <select
                  value={scalePractice.scaleType}
                  onChange={(e) => scalePractice.setScaleType(e.target.value as ScaleType)}
                  className="select-field text-xs"
                >
                  {scalePractice.availableScales.map(scale => (
                    <option key={scale.type} value={scale.type}>{scale.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark">
                  Play: <span className="text-primary-light dark:text-primary-dark font-bold">{scalePractice.playBeats}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="16"
                  value={scalePractice.playBeats}
                  onChange={(e) => scalePractice.setPlayBeats(parseInt(e.target.value))}
                  className="slider-track"
                />
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark">
                  Rest: <span className="text-primary-light dark:text-primary-dark font-bold">{scalePractice.restBeats}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="16"
                  value={scalePractice.restBeats}
                  onChange={(e) => scalePractice.setRestBeats(parseInt(e.target.value))}
                  className="slider-track"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark uppercase tracking-wider">Dir</label>
                <div className="flex justify-center gap-1">
                  {directionOptions.map((dir) => (
                    <button
                      key={dir.value}
                      onClick={() => scalePractice.setScaleDirection(dir.value)}
                      className={`px-2 py-1 rounded text-xs font-medium transition-all duration-200 ${scalePractice.scaleDirection === dir.value
                        ? 'bg-accent-light dark:bg-accent-dark text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                    >
                      {dir.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-secondary-light dark:text-secondary-dark uppercase tracking-wider">Loop</label>
                <div className="flex justify-center gap-1">
                  {loopOptions.map((loop) => (
                    <button
                      key={loop.value}
                      onClick={() => scalePractice.setLoopMode(loop.value)}
                      className={`px-2 py-1 rounded text-xs font-medium transition-all duration-200 ${scalePractice.loopMode === loop.value
                        ? 'bg-accent-light dark:bg-accent-dark text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-800 text-secondary-light dark:text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                    >
                      {loop.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {metronome.isPlaying && (
              <div className="card p-3 bg-gray-50 dark:bg-gray-800/50 border border-border-light dark:border-border-dark">
                <ScaleStaffVisualizer
                  scaleNotes={scalePractice.scaleNotes}
                  currentNoteIndex={scalePractice.currentNoteIndex}
                  beatsPlayed={scalePractice.beatsPlayedForNote}
                  totalBeats={scalePractice.playBeats}
                  isRest={scalePractice.isRest}
                  isPlaying={metronome.isPlaying}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
