import type { Register } from '../types';

export const REGISTER_OPTIONS: { value: Register; label: string }[] = [
  { value: 'chalumeau', label: 'Chalumeau' },
  { value: 'clarion', label: 'Clarion' },
  { value: 'altissimo', label: 'Altissimo' },
];

export const REGISTER_OPTIONS_WITH_COLORS: { value: Register; label: string; color: string }[] = [
  { value: 'chalumeau', label: 'Chalumeau', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' },
  { value: 'clarion', label: 'Clarion', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' },
  { value: 'altissimo', label: 'Altissimo', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' },
];
