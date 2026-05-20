import type { Note, RegisterInfo, Register, KeyId, FingeringAlternative } from '../types';

export const registers: RegisterInfo[] = [
  { id: 'chalumeau', name: 'Chalumeau', description: 'Low register (E3 - Bb4)', startNote: 'E3', endNote: 'Bb4' },
  { id: 'clarion', name: 'Clarion', description: 'Middle register (B4 - C6)', startNote: 'B4', endNote: 'C6' },
  { id: 'altissimo', name: 'Altissimo', description: 'High register (C#6 - C7)', startNote: 'C#6', endNote: 'C7' }
];

function createNote(
  name: string,
  octave: number,
  register: Register,
  keys: KeyId[],
  alternatives?: FingeringAlternative[]
): Note {
  const noteName = `${name}${octave}`;
  return {
    note: noteName,
    name,
    octave,
    register,
    keys,
    alternatives,
    description: getFingeringDescription(keys)
  };
}

const KEY_LABELS: Partial<Record<KeyId, string>> = {
  register: 'Register Key',
  lthumb: 'L Thumb',
  l1: 'L1',
  l2: 'L2',
  l3: 'L3',
  lsliver: 'L Sliver Key',
  csharp: 'C#/G# Key',
  lfsharpcsharp: 'L F#/C# Key',
  leb: 'L E/B Key',
  lfc: 'L F/C Key',
  rfsharpcsharp: 'R F#/C# Key',
  reb: 'R E/B Key',
  rgsharpdsharp: 'R G#/D# Key',
  rfc: 'R F/C Key',
  trill1: 'Trill Key 1',
  trill2: 'Trill Key 2',
  sidefsharpcsharp: 'Side F#/C# Key',
  sidedsharpasharp: 'Side Eb/Bb Key',
  r1: 'R1',
  r2: 'R2',
  r3: 'R3',
  rsliver: 'R Sliver Key',
  akey: 'A Key',
  aflat: 'A-flat Key',
};

function getFingeringDescription(keys: KeyId[]): string {
  if (keys.length === 0) return 'Open (no keys pressed)';
  return keys.map(k => KEY_LABELS[k] || k).join(', ');
}

// ============================================
// CHALUMEAU REGISTER (register=false)
// ============================================

export const fingerings: Note[] = [
  createNote('E', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'reb'],
     [{ keys: ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'leb'] }]
    ),
  
  createNote('F', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfc'],
    [{ keys: ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'lfc']}]
  ),
  
  createNote('F#', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfsharpcsharp'],
    [{ keys: ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'lfsharpcsharp']}]
  ),
  
  createNote('G', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3']),
  
  createNote('G#', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rgsharpdsharp']),
  
  createNote('A', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2']),
  
  createNote('Bb', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r1']),
  
  createNote('B', 3, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'r2']),
  
  createNote('C', 4, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3']),
  
  createNote('C#', 4, 'chalumeau', ['lthumb', 'l1', 'l2', 'l3', 'csharp']),
  
  createNote('D', 4, 'chalumeau', ['lthumb', 'l1', 'l2']),

  createNote('Eb', 4, 'chalumeau', ['lthumb', 'l1', 'l2', 'sidedsharpasharp']),
  
  createNote('E', 4, 'chalumeau', ['lthumb', 'l1']),
  
  createNote('F', 4, 'chalumeau', ['lthumb']),
  
  createNote('F#', 4, 'chalumeau', ['l1']),
  
  createNote('G', 4, 'chalumeau', []),
  
  createNote('G#', 4, 'chalumeau', ['aflat'],
    [{ name: 'Resonance', keys: ['aflat', 'r1', 'r2', 'r3'] }]
  ),
  
  createNote('A', 4, 'chalumeau', ['akey'],
    [{ name: 'Resonance', keys: ['akey', 'r1', 'r2'] }]
  ),
  
  createNote('Bb', 4, 'chalumeau', ['register', 'akey'],
    [{ name: 'Resonance', keys: ['register', 'akey', 'r1', 'r2'] }]
  ),
  
  // === CLARION REGISTER (register=true) ===
  // B4 - Register + all
  createNote('B', 4, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'reb'],
     [{ keys: ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'leb'] }]
    ),

  // C5 - Register + L1,2,3
  createNote('C', 5, 'clarion', ['register','lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfc'],
    [{ keys: ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'lfc']}]
  ),
  // C#5 - Register + C# or F#/C#
  createNote('C#', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfsharpcsharp'],
    [{ keys: ['lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'lfsharpcsharp']}]
  ),
  // D5 - Register + L1,2
  createNote('D', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3'],
    [{ name: 'With low F', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfc'] }]
  ),
  
  // Eb5 - Register + L1 + side or sliver
  createNote('Eb', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rgsharpdsharp'],
    [{ name: 'With low F', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'rgsharpdsharp', 'rfc'] }]
  ),
  
  // E5 - Register + L1
  createNote('E', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2'],
    [{ name: 'With R3', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3'] }]
  ),
  
  // F5 - Register (open)
  createNote('F', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1'],
    [{ name: 'With R2', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2'] }]
  ),
  
  // F#5 - Register + F#/C#
  createNote('F#', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'r2'],
    [{ name: 'With low F', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r2', 'rfc'] }]
  ),
  
  // G5 - Register (open)
  createNote('G', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3'],
    [{ name: 'With R2', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r2'] }]
  ),
  
  // === ALTISSIMO REGISTER ===
  // G#5 - Register + side
  createNote('G#', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'l3', 'csharp'],
    [{ name: 'Full RH', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r2', 'r3', 'csharp'] }]
  ),
  
  // A5 - Register + L1
  createNote('A', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2']),
  
  // Bb5 - Register + L1 + side
  createNote('Bb', 5, 'clarion', ['register', 'lthumb', 'l1', 'l2', 'sidedsharpasharp']),
  
  // B5 - Register + L1,2
  createNote('B', 5, 'clarion', ['register', 'lthumb', 'l1'],
    [{ name: 'Side key', keys: ['register', 'lthumb', 'l1', 'sidefsharpcsharp'] }]
  ),
  
  // C6 - Forked altissimo
  createNote('C', 6, 'clarion', ['register', 'lthumb'],
    [
      { name: 'Full fork', keys: ['register', 'lthumb', 'l2', 'l3', 'r1', 'r2', 'r3', 'rgsharpdsharp'] },
      { name: 'Resonance', keys: ['register', 'lthumb', 'r1', 'r2', 'r3'] },
    ]
  ),
  
  // C#6 - Forked + C#
  createNote('C#', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'r1', 'r2', 'rgsharpdsharp'],
    [
      { name: 'With R3', keys: ['register', 'lthumb', 'l2', 'l3', 'r1', 'r2', 'r3', 'rgsharpdsharp'] },
      { name: 'With L1', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'rgsharpdsharp'] },
    ]
  ),
  
  // D6 - Forked + L1
  createNote('D', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'r1', 'rgsharpdsharp'],
    [{ keys: ['register', 'lthumb', 'l2', 'l3', 'r1', 'r3', 'rgsharpdsharp'] }]
  ),
  
  // Eb6 - Forked + side
  createNote('Eb', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'r1', 'rsliver', 'rgsharpdsharp'],
    [{ keys: ['register', 'lthumb', 'l2', 'l3', 'r2', 'rgsharpdsharp'] }]
  ),
  
  // E6 - Forked
  createNote('E', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'rgsharpdsharp'],
    [
      { name: 'No thumb', keys: ['register', 'l2', 'l3', 'r1', 'r2', 'r3', 'rgsharpdsharp'] },
      { name: 'R2 fork', keys: ['register', 'lthumb', 'l2', 'l3', 'r2', 'rgsharpdsharp'] },
    ]
  ),
  
  // F6 - Forked + F#/C#
  createNote('F', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'csharp', 'rgsharpdsharp'],
    [
      { name: 'Full hand', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'csharp', 'r1', 'r2', 'r3'] },
      { name: 'Fork', keys: ['register', 'lthumb', 'l1', 'l2', 'l3', 'r1', 'r3', 'rgsharpdsharp'] },
    ]
  ),
  
  // F#6 - Forked + side + F#/C#
  createNote('F#', 6, 'altissimo', ['register', 'lthumb', 'l2'],
    [
      { name: 'With G# key', keys: ['register', 'lthumb', 'l2', 'l3', 'rgsharpdsharp'] },
      { name: 'With C# key', keys: ['register', 'lthumb', 'l1', 'l2', 'csharp'] },
    ]
  ),
  
  // G6 - Forked + L1
  createNote('G', 6, 'altissimo', ['register', 'lthumb', 'l2', 'r1', 'r2', 'rgsharpdsharp'],
    [{ keys: ['register', 'l2', 'l3', 'r1', 'rgsharpdsharp']}]
  ),
  
  // G#6 - Forked + L1 + side
  createNote('G#', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'r1', 'rsliver', 'rgsharpdsharp'],
    [{ keys: ['register', 'lthumb', 'l2', 'l3', 'r1', 'r2', 'r3', 'rfc', 'lfsharpcsharp']}]
  ),
  
  // A6 - Forked + L1,2
  createNote('A', 6, 'altissimo', ['register', 'lthumb', 'l2', 'l3', 'rgsharpdsharp', 'lfsharpcsharp'],
    [
      { name: 'No C# key', keys: ['register', 'lthumb', 'l1', 'l2', 'r1', 'r2', 'rgsharpdsharp'] },
      { name: 'Full RH', keys: ['register', 'lthumb', 'l2', 'l3', 'r1', 'r2', 'rgsharpdsharp', 'lfsharpcsharp'] },
    ]
  ),
  
  // Bb6 - Forked + L1,2 + side
  createNote('Bb', 6, 'altissimo', ['register', 'lthumb', 'aflat', 'l2', 'l3', 'csharp', 'rgsharpdsharp'],
    [
      { keys: ['register', 'lthumb', 'aflat', 'l2', 'l3', 'csharp', 'sidedsharpasharp', 'sidefsharpcsharp'],},
      { keys: ['register', 'lthumb', 'l2', 'l3', 'r1', 'r2', 'r3', 'csharp', 'rfc'] }
    ]
  ),
  
  // B6 - Forked + L1,2,3
  createNote('B', 6, 'altissimo', ['register', 'lthumb', 'aflat', 'l1', 'l2', 'r1', 'r2'],
    [
      { keys: ['register', 'lthumb', 'l1', 'l2', 'r1', 'r2', 'rfsharpcsharp'],},
      { keys: ['register', 'lthumb', 'aflat', 'l1', 'l2', 'r1', 'r2', 'csharp', 'rgsharpdsharp'] }
    ]
  ),
  
  // C7 - Forked + trill or side
  createNote('C', 7, 'altissimo', ['register', 'lthumb', 'aflat', 'l1', 'r1', 'rfsharpcsharp'],
    [
      { keys: ['register', 'lthumb', 'aflat', 'l1', 'r1', 'lfsharpcsharp'],},
      { keys: ['register', 'lthumb', 'l1', 'r1', 'rfc'] },
      { keys: ['register', 'lthumb', 'l1', 'r1', 'lfc'] }
    ]
  ),
];

export function getNotesByRegister(register: Register): Note[] {
  return fingerings.filter(n => n.register === register);
}

export function getAllNotes(): Note[] {
  return fingerings;
}

export function getNoteByName(note: string): Note | undefined {
  return fingerings.find(n => n.note === note);
}

export function hasAlternatives(note: string): boolean {
  const found = getNoteByName(note);
  return !!found && !!found.alternatives && found.alternatives.length > 0;
}