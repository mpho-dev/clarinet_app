import type { ScaleNote, ScaleType } from '../types';

const solfegeMap: Record<number, string> = {
  0: 'Do', 1: 'Di', 2: 'Re', 3: 'Ri', 4: 'Mi', 5: 'Fa', 6: 'Fi',
  7: 'So', 8: 'Si', 9: 'La', 10: 'Li', 11: 'Ti', 12: 'Do',
};

function getSolfege(intervalFromRoot: number): string {
  const intervalMod = intervalFromRoot % 12;
  return solfegeMap[intervalMod] || 'Do';
}

interface ScaleListProps {
  rootNotes: readonly string[];
  selectedRoot: string;
  onRootSelect: (root: string) => void;
  scaleType: ScaleType;
  scaleNotes: ScaleNote[];
  selectedNote: string;
  onNoteSelect: (note: string) => void;
}

export function ScaleList({
  rootNotes,
  selectedRoot,
  onRootSelect,
  scaleNotes,
  selectedNote,
  onNoteSelect,
}: ScaleListProps) {
  const rootSelectedClass = (isSelected: boolean) => isSelected 
    ? "bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-md"
    : "bg-gray-50 dark:bg-gray-800/50 text-secondary-light dark:text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent hover:border-accent-light/30 dark:hover:border-accent-dark/30";

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <label className="section-title mb-0">Root Note</label>
        <div className="flex flex-wrap gap-2">
          {rootNotes.map((root) => {
            const isSelected = selectedRoot === root;
            return (
              <button
                key={root}
                onClick={() => onRootSelect(root)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-150 min-h-touch hover:scale-[1.02] active:scale-[0.98] ${rootSelectedClass(isSelected)}`}
              >
                {root}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="section-title mb-0">
          Scale Notes <span className="normal-case font-normal opacity-60">(tap to see fingering)</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {scaleNotes.map((sn) => {
            const isSelected = selectedNote === sn.note;
            return (
              <button
                key={sn.note}
                onClick={() => onNoteSelect(sn.note)}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 min-h-touch flex flex-col items-center hover:scale-[1.02] active:scale-[0.98] ${rootSelectedClass(isSelected)}`}
              >
                <span className="text-base">{sn.note.replace(/\d/g, '')}</span>
                <span className={`text-[10px] ${isSelected ? 'text-white/70' : 'opacity-60'}`}>
                  {getSolfege(sn.intervalFromRoot)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}