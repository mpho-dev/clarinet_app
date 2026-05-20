import type { Register } from '../types';
import { REGISTER_INFO } from '../data/notes';

interface RegisterSelectorProps {
  activeRegister: Register;
  onRegisterChange: (register: Register) => void;
}

const registers: Register[] = ['chalumeau', 'clarion', 'altissimo'];

export function RegisterSelector({ activeRegister, onRegisterChange }: RegisterSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="section-title mb-0">Register</label>
      <div className="flex items-center gap-3">
        <select
          value={activeRegister}
          onChange={(e) => onRegisterChange(e.target.value as Register)}
          className="select-field flex-1"
        >
          {registers.map((reg) => (
            <option key={reg} value={reg}>
              {REGISTER_INFO[reg].name} ({REGISTER_INFO[reg].startNote}–{REGISTER_INFO[reg].endNote})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}