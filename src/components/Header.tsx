import { useState } from 'react';
import { ClarinetIcon } from './icons/ClarinetIcon';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  theme: string;
}

export function Header({ isDark, onToggleTheme, theme }: HeaderProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    setIsAnimating(true);
    onToggleTheme();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <header className="sticky top-0 z-40 glass">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="text-accent-light dark:text-accent-dark">
            <ClarinetIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-primary-light dark:text-primary-dark tracking-tight">
              Clarinet
            </h1>
            <p className="text-xs text-secondary-light dark:text-secondary-dark -mt-0.5">
              Learning Guide
            </p>
          </div>
        </div>
        
        <button
          onClick={handleToggle}
          className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 
                     transition-all duration-200 active:scale-95
                     min-h-touch min-w-touch flex items-center justify-center"
          aria-label={`Switch theme (currently ${theme})`}
        >
          <div className={`transition-transform duration-300 ${isAnimating ? 'rotate-180' : ''}`}>
            {theme === 'system' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-secondary-light dark:text-secondary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            ) : isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent-light dark:text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-accent-light dark:text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </div>
        </button>
      </div>
    </header>
  );
}