import type { Note } from '../types';

interface NoteSelectorProps {
  notes: Note[];
  selectedNote: string;
  onNoteSelect: (note: string) => void;
}

export function NoteSelector({ notes, selectedNote, onNoteSelect }: NoteSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="section-title">Select Note</h3>
      <div className="grid grid-cols-4 gap-2">
        {notes.map((note) => {
          const isSelected = selectedNote === note.note;
          const selectedClass = isSelected 
            ? "bg-gradient-to-br from-accent-light to-accent-light/80 dark:from-accent-dark dark:to-accent-dark/80 text-white shadow-md"
            : "bg-gray-50 dark:bg-gray-800/50 text-secondary-light dark:text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent hover:border-accent-light/30 dark:hover:border-accent-dark/30";
          
          return (
            <button
              key={note.note}
              onClick={() => onNoteSelect(note.note)}
              className={`py-3 px-2 text-center rounded-xl font-semibold text-sm transition-all duration-150 min-h-touch hover:scale-[1.02] active:scale-[0.98] ${selectedClass}`}
              aria-pressed={isSelected}
            >
              <span className="block text-base">{note.note.replace(/\d/g, '')}</span>
              <span className={`text-[10px] ${isSelected ? 'text-white/70' : 'text-secondary-light/70 dark:text-secondary-dark/70'}`}>
                {note.octave}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}