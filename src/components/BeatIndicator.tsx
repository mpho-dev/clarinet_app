interface BeatIndicatorProps {
  isPlaying: boolean;
  currentBeat: number;
  beatsPerMeasure: number;
  bpm?: number;
}

export function BeatIndicator({ isPlaying, currentBeat, beatsPerMeasure, bpm = 120 }: BeatIndicatorProps) {
  const pulseDuration = 60 / bpm;
  
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      {Array.from({ length: beatsPerMeasure }).map((_, index) => {
        const isActive = isPlaying && currentBeat === index + 1;
        const isAccent = index === 0;
        
        return (
          <div
            key={index}
            className={`
              w-4 h-4 rounded-full transition-all duration-100
              ${isActive 
                ? isAccent 
                  ? 'bg-accent-light dark:bg-accent-dark scale-125 shadow-lg shadow-accent-light/50 dark:shadow-accent-dark/50' 
                  : 'bg-accent-light/70 dark:bg-accent-dark/70 scale-110 shadow-md shadow-accent-light/30 dark:shadow-accent-dark/30'
                : 'bg-gray-300 dark:bg-gray-600'
              }
            `}
            style={isActive ? { animation: `beatPulse ${pulseDuration}s ease-out` } : undefined}
          />
        );
      })}
      <style>{`
        @keyframes beatPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}