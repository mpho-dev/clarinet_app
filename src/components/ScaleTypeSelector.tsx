import type { ScaleType } from '../types';

interface ScaleTypeSelectorProps {
  selectedType: ScaleType;
  onTypeChange: (type: ScaleType) => void;
  scaleTypes: { type: ScaleType; name: string }[];
}

export function ScaleTypeSelector({ selectedType, onTypeChange, scaleTypes }: ScaleTypeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="section-title mb-0">Scale Type</label>
      <select
        value={selectedType}
        onChange={(e) => onTypeChange(e.target.value as ScaleType)}
        className="select-field"
      >
        {scaleTypes.map((st) => (
          <option key={st.type} value={st.type}>
            {st.name}
          </option>
        ))}
      </select>
    </div>
  );
}