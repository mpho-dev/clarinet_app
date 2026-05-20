interface AlternativeToggleProps {
  alternatives: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function AlternativeToggle({ alternatives, selectedIndex, onSelect }: AlternativeToggleProps) {
  if (alternatives.length <= 1) return null;

  return (
    <div className="flex gap-2 mt-3">
      {alternatives.map((alt, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={`
            flex-1 py-2 px-3 text-sm font-medium rounded-lg
            transition-colors duration-150 min-h-touch
            ${selectedIndex === index
              ? 'bg-accent-light dark:bg-accent-dark text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
            }
          `}
          aria-pressed={selectedIndex === index}
        >
          {alt}
        </button>
      ))}
    </div>
  );
}