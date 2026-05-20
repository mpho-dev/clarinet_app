import type { Register } from '../types';
import { REGISTER_INFO } from '../data/notes';

interface RegisterTabsProps {
  activeRegister: Register;
  onRegisterChange: (register: Register) => void;
}

const registers: Register[] = ['chalumeau', 'clarion', 'altissimo'];

export function RegisterTabs({ activeRegister, onRegisterChange }: RegisterTabsProps) {
  return (
    <div className="px-3 py-2">
      <div className="flex items-center justify-center gap-1.5 p-1 bg-surface-light dark:bg-surface-dark rounded-lg border border-border-light dark:border-border-dark">
        {registers.map((reg) => {
          const isActive = activeRegister === reg;
          const info = REGISTER_INFO[reg];
          
          return (
            <button
              key={reg}
              onClick={() => onRegisterChange(reg)}
              className={`
                flex-1 py-1.5 px-3 text-xs font-medium rounded-md
                transition-all duration-200
                ${isActive 
                  ? 'bg-accent-light dark:bg-accent-dark text-white shadow-sm' 
                  : 'text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
                }
              `}
              aria-pressed={isActive}
            >
              <span className="block">{info.name}</span>
              <span className={`text-[9px] ${isActive ? 'text-white/70' : 'text-secondary-light dark:text-secondary-dark'}`}>
                {info.startNote}–{info.endNote}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}