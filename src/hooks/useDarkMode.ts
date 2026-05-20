import { useState, useEffect } from 'react';

type DarkModeState = 'light' | 'dark' | 'system';

export function useDarkMode() {
  const [theme, setTheme] = useState<DarkModeState>(() => {
    if (typeof window === 'undefined') return 'system';
    const stored = localStorage.getItem('theme') as DarkModeState;
    return stored || 'system';
  });

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const updateDarkMode = () => {
      if (theme === 'system') {
        setIsDark(mediaQuery.matches);
      } else {
        setIsDark(theme === 'dark');
      }
    };

    updateDarkMode();

    const handler = () => updateDarkMode();
    mediaQuery.addEventListener('change', handler);

    return () => mediaQuery.removeEventListener('change', handler);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [isDark, theme]);

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const isSystem = theme === 'system';

  return { isDark, toggleTheme, theme, isSystem };
}