import type { ClefNote, Accidental, NoteValue } from '../types';

interface StaffNotationProps {
  notes?: ClefNote[];
  timeSignature?: string;
  showClef?: boolean;
  highlightIndex?: number;
  width?: number;
  isDark?: boolean;
  showBarLines?: boolean;
}

const STAFF_LINE_SPACING = 12;
const STAFF_TOP = 20;
const STAFF_BOTTOM = STAFF_TOP + STAFF_LINE_SPACING * 4;
const STAFF_MARGIN_LEFT = 32;
const NOTE_SPACING = 24;
const NOTEHEAD_WIDTH = 10;
const NOTEHEAD_HEIGHT = 7;

const NOTE_ORDER: Record<string, number> = {
  C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6,
};

function getStaffPosition(noteName: string, octave: number): number {
  const idx = NOTE_ORDER[noteName] ?? 0;
  return idx / 2.0 + (octave - 4) * 3.5 - 1;
}

function getLedgerLines(pos: number): number[] {
  const lines: number[] = [];
  if (pos < 0) {
    const last = Math.floor(pos);
    for (let i = -1; i >= last; i -= 1) {
      lines.push(i);
    }
  } else if (pos > 4) {
    const last = Math.ceil(pos);
    for (let i = 5; i <= last; i += 1) {
      lines.push(i);
    }
  }
  return lines;
}

function getNoteValueClass(value?: NoteValue, _dotted?: boolean): { fill: boolean; stem: boolean; flagCount: number } {
  switch (value) {
    case 'whole': return { fill: false, stem: false, flagCount: 0 };
    case 'half': return { fill: false, stem: true, flagCount: 0 };
    case 'quarter': return { fill: true, stem: true, flagCount: 0 };
    case 'eighth': return { fill: true, stem: true, flagCount: 1 };
    case 'sixteenth': return { fill: true, stem: true, flagCount: 2 };
    default: return { fill: true, stem: true, flagCount: 0 };
  }
}

function drawAccidental(acc: Accidental): string {
  switch (acc) {
    case 'sharp': return '\u266F';
    case 'flat': return '\u266D';
    case 'natural': return '\u266E';
  }
}

function TrebleClef({ isDark }: { isDark: boolean }) {
  const color = isDark ? '#f5f5f5' : '#1a1a1a';
  return (
    <text
      x={6}
      y={STAFF_TOP + STAFF_LINE_SPACING * 3.5}
      fontSize={48}
      fontFamily="serif"
      fill={color}
      opacity={0.85}
      style={{ userSelect: 'none' }}
    >
      𝄞
    </text>
  );
}

function NoteHead({ x, y, fill, isDark }: { x: number; y: number; fill: boolean; isDark: boolean }) {
  const color = isDark ? '#f5f5f5' : '#1a1a1a';
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={NOTEHEAD_WIDTH / 2}
      ry={NOTEHEAD_HEIGHT / 2}
      fill={fill ? color : 'none'}
      stroke={color}
      strokeWidth={1.2}
      transform={`rotate(-15, ${x}, ${y})`}
    />
  );
}

function Stem({ x, y, up, length = 36, color }: { x: number; y: number; up: boolean; length?: number; color?: string }) {
  const stemEnd = up ? y - length : y + length;
  return (
    <line
      x1={x}
      y1={y}
      x2={x}
      y2={stemEnd}
      stroke={color || 'currentColor'}
      strokeWidth={1.5}
    />
  );
}

function Flag({ x, y, up, count = 1, color }: { x: number; y: number; up: boolean; count?: number; color?: string }) {
  const dir = up ? -1 : 1;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => (
        <path
          key={i}
          d={`M ${x} ${y + dir * (36 - i * 10)} Q ${x + 10 * dir} ${y + dir * (30 - i * 10)}, ${x + 6 * dir} ${y + dir * (36 - i * 10)}`}
          fill="none"
          stroke={color || 'currentColor'}
          strokeWidth={1.5}
        />
      ))}
    </g>
  );
}

export function StaffNotation({
  notes = [],
  timeSignature,
  showClef = true,
  showBarLines = true,
  highlightIndex,
  width,
  isDark = false,
}: StaffNotationProps) {
  const lineColor = isDark ? '#555' : '#999';
  const noteColor = isDark ? '#f5f5f5' : '#1a1a1a';

  const totalWidth = Math.max(
    width || (notes.length > 0 ? STAFF_MARGIN_LEFT + notes.length * NOTE_SPACING + 24 : 200),
    200
  );
  const svgHeight = STAFF_TOP + STAFF_LINE_SPACING * 6;

  const startX = STAFF_MARGIN_LEFT + (showClef ? 24 : 0);

  const staffLines = [0, 1, 2, 3, 4].map(i => STAFF_TOP + i * STAFF_LINE_SPACING);

  return (
    <svg
      width={totalWidth}
      height={svgHeight}
      viewBox={`0 0 ${totalWidth} ${svgHeight}`}
      className="overflow-visible"
      style={{ display: 'block' }}
    >
      <style>{`
        .staff-note-current { animation: staffNotePulse 0.6s ease-in-out infinite alternate; }
        @keyframes staffNotePulse {
          0% { opacity: 0.7; }
          100% { opacity: 1; }
        }
      `}</style>

      {staffLines.map((y, i) => (
        <line
          key={i}
          x1={STAFF_MARGIN_LEFT}
          y1={y}
          x2={totalWidth - 8}
          y2={y}
          stroke={lineColor}
          strokeWidth={0.8}
        />
      ))}

      {showBarLines && notes.length > 0 && (
        <line
          x1={STAFF_MARGIN_LEFT}
          y1={STAFF_TOP}
          x2={STAFF_MARGIN_LEFT}
          y2={STAFF_BOTTOM}
          stroke={lineColor}
          strokeWidth={1.5}
        />
      )}

      {showClef && <TrebleClef isDark={isDark} />}

      {timeSignature && (
        <text
          x={startX - 14}
          y={STAFF_TOP + STAFF_LINE_SPACING * 1.8}
          fontSize={14}
          fill={noteColor}
          fontFamily="serif"
          textAnchor="middle"
        >
          {timeSignature.split('/').map((part, i) => (
            <tspan key={i} x={startX - 14} dy={i === 0 ? 0 : STAFF_LINE_SPACING * 0.9}>
              {part}
            </tspan>
          ))}
        </text>
      )}

      {notes.map((clefNote, idx) => {
        const pos = getStaffPosition(clefNote.note, clefNote.octave);
        const y = STAFF_TOP + STAFF_LINE_SPACING * 2 + STAFF_LINE_SPACING * (4 - pos);
        const x = startX + idx * NOTE_SPACING;
        const isHighlighted = highlightIndex === idx;
        const vc = getNoteValueClass(clefNote.value, clefNote.dotted);
        const stemUp = pos > 2.5;

        const ledgerLines = getLedgerLines(pos);

        return (
          <g key={idx} className={isHighlighted ? 'staff-note-current' : ''}>
            {ledgerLines.map((ll) => {
              const ly = STAFF_TOP + STAFF_LINE_SPACING * 2 + STAFF_LINE_SPACING * (4 - ll);
              return (
                <line
                  key={`ll-${ll}`}
                  x1={x - NOTEHEAD_WIDTH}
                  y1={ly}
                  x2={x + NOTEHEAD_WIDTH}
                  y2={ly}
                  stroke={noteColor}
                  strokeWidth={0.8}
                />
              );
            })}

            {clefNote.accidental && (
              <text
                x={x - NOTEHEAD_WIDTH - 8}
                y={y + 4}
                fontSize={11}
                fill={noteColor}
                textAnchor="middle"
                fontFamily="serif"
              >
                {drawAccidental(clefNote.accidental)}
              </text>
            )}

            <NoteHead x={x} y={y} fill={vc.fill} isDark={isDark} />

            {vc.stem && (
              <Stem x={x + NOTEHEAD_WIDTH / 2 * (stemUp ? 1 : -1) + (stemUp ? 1 : -1)} y={y} up={stemUp} color={noteColor} />
            )}

            {vc.flagCount > 0 && (
              <Flag
                x={x + NOTEHEAD_WIDTH / 2 + 1}
                y={y}
                up={stemUp}
                count={vc.flagCount}
                color={noteColor}
              />
            )}

            {clefNote.dotted && (
              <circle
                cx={x + NOTEHEAD_WIDTH / 2 + 6}
                cy={y + 2}
                r={2}
                fill={noteColor}
              />
            )}
          </g>
        );
      })}

      {showBarLines && notes.length > 0 && (
        <line
          x1={startX + notes.length * NOTE_SPACING}
          y1={STAFF_TOP}
          x2={startX + notes.length * NOTE_SPACING}
          y2={STAFF_BOTTOM}
          stroke={lineColor}
          strokeWidth={1.5}
        />
      )}
    </svg>
  );
}

// getNoteNameWithOctave is imported from '../data/notes' in consumers
