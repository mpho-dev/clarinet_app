# Clarinet Fingering Chart App - Specification

## Project Overview
- **Project Name**: Clarinet Fingering Chart
- **Type**: Progressive Web App (PWA)
- **Core Functionality**: Interactive fingering chart for beginner to advanced clarinet players showing proper finger placement for all notes from E3 to C7
- **Target Users**: Beginner clarinet learners, music teachers, students

## Technical Stack
- Vite + React + TypeScript
- TailwindCSS with dark mode
- Vitest + @testing-library/react
- vite-plugin-pwa (offline-first PWA)

## UI/UX Specification

### Layout Structure
- **Single page app** with vertical scroll
- **Header**: App title + dark mode toggle
- **Register tabs**: Chalumeau | Clarion | Altissimo (sticky)
- **Main content**: 
  - Left/top: SVG clarinet diagram (responsive)
  - Right/bottom: Note selector (scrollable list)
- **Footer**: Selected note info + alternative fingering toggle (if applicable)

### Responsive Breakpoints
- **Mobile** (< 640px): Stacked layout, full-width components
- **Tablet** (640px - 1024px): Side-by-side, medium SVG
- **Desktop** (> 1024px): Max-width container, centered

### Color Palette

#### Light Mode
| Element | Color |
|---------|-------|
| Background | #f8f5f0 (warm off-white, like sheet music) |
| Surface | #ffffff |
| Primary text | #1a1a1a |
| Secondary text | #5c5c5c |
| Accent | #2563eb (classic blue) |
| Key pressed | #1a1a1a (filled black) |
| Key open | #3b3b3b (outline dark gray) |
| Register tab active | #2563eb |
| Register tab inactive | #9ca3af |

#### Dark Mode
| Element | Color |
|---------|-------|
| Background | #0f0f0f |
| Surface | #1a1a1a |
| Primary text | #f5f5f5 |
| Secondary text | #a3a3a3 |
| Accent | #60a5fa |
| Key pressed | #f5f5f5 |
| Key open | #737373 |
| Register tab active | #60a5fa |
| Register tab inactive | #525252 |

### Typography
- **Font family**: System UI stack (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)
- **Note names**: 24px bold (mobile), 32px desktop
- **Fingering info**: 16px regular
- **Tabs**: 14px medium
- **Buttons**: 16px medium

### Spacing System
- **Base unit**: 4px
- **Component padding**: 16px (4 units)
- **Section spacing**: 24px (6 units)
- **Tap targets**: Minimum 48px for touch accessibility

### Components

#### 1. Header
- App title: "Clarinet" + "Learning Guide" (subtitle)
- Dark mode toggle: Sun/Moon icon button (right-aligned)

#### 2. RegisterTabs
- Three tabs: Chalumeau, Clarion, Altissimo
- Active state: Accent color, underline
- Inactive state: Gray text
- Smooth transition on switch

#### 3. ClarinetDiagram (SVG)
- Responsive SVG from template.svg
- Keys identified by SVG path IDs (e.g., "l1", "r2", "register")
- Pressed keys: Filled (change stroke to filled)
- Open keys: Outline only
- Animated transition between states (150ms)

#### 4. NoteSelector
- Scrollable vertical list of notes in current register
- Each note: 48px minimum height
- Selected state: Accent background, white text
- Hover: Subtle background change

#### 5. FingeringInfo
- Current note display (e.g., "D4 - Third octave")
- Finger position description (e.g., "Left: 1, 2, 3 | Right: 1, 2")
- Alternative fingering indicator if available

#### 6. AlternativeToggle
- Shown only when alternatives exist
- "Alt 1 | Alt 2" style toggle
- Clear visual indication of active alternative

### Animations & Transitions
- Tab switch: 150ms ease-out
- Key press: 150ms ease-in-out (SVG fill change)
- Note selection: 100ms background transition
- Dark mode: 200ms color transition

## Functionality Specification

### Core Features

#### 1. Note Selection
- User taps note from list
- SVG updates to show required keys
- Fingering info updates with description

#### 2. Register Navigation
- Three registers with specific note ranges:
  - **Chalumeau** (Low register): E3, F3, F#3, G3, G#3, A3, Bb3, B3, C4, C#4, D4, Eb4, E4, F4, F#4, G4, G#4, A4, Bb4 (19 notes)
  - **Clarion** (Middle register): B4, C5, C#5, D5, Eb5, E5, F5, F#5, G5, G#5, A5, Bb5, B5, C6 (14 notes)
  - **Altissimo** (High register): C#6, D6, Eb6, E6, F6, F#6, G6, G#6, A6, Bb6, B6, C7 (12 notes)

#### 3. Alternative Fingerings
- Some notes have multiple valid fingerings
- Mark primary vs alternative
- Allow user to toggle between them

#### 4. Dark Mode
- System preference detection on load
- Manual toggle override
- Persist preference in localStorage

#### 5. PWA Features
- Installable on mobile (add to home screen)
- Works fully offline after first load
- Service worker caches all assets

### SVG Key Mapping

| Key ID | Description |
|--------|------------|
| register | Register key (octave key) |
| lthumb | Left thumb (Bb key) |
| l1 | Left first finger |
| l2 | Left second finger |
| l3 | Left third finger |
| lsliver | Left sliver key |
| csharp | Left C#/G# key |
| lfsharpcsharp | Left F#/C# key |
| leb | Left E/B key |
| lfc | Left F/C key |
| rfsharpcsharp | Right F#/C# key |
| reb | Right E/B key |
| rgsharpdsharp | Right G#/D# key |
| rfc | Right F/C key |
| trill1 | Trill key 1 |
| trill2 | Trill key 2 |
| sidefsharpcsharp | Side F#/C# key |
| sidedsharpasharp | Side Eb/Bb key |
| r1 | Right first finger |
| r2 | Right second finger |
| r3 | Right third finger |
| rsliver | Right sliver key |
| thumblowd | Thumb low D |
| thumblowcsharp | Thumb low Db |
| thumblowc | Thumb low C |

### Fingering Data Structure
Each note has:
- `note`: Note name with octave (e.g., "D4")
- `register`: chalumeau | clarion | altissimo
- `keys`: Array of key IDs that should be pressed
- `alternatives`: Optional array of alternative key combinations

### Edge Cases
- Notes with no alternative fingerings: Hide toggle
- Register boundary notes: Show both registers in picker
- Touch vs mouse: Both input methods supported

## Acceptance Criteria

### Visual Checkpoints
- [ ] App loads with responsive layout
- [ ] SVG diagram renders all keys correctly
- [ ] Dark mode toggles correctly
- [ ] Register tabs switch notes correctly
- [ ] Keys animate when note selected
- [ ] Note selector scrolls smoothly

### Functional Checkpoints
- [ ] All notes from E3 to C7 have fingerings
- [ ] Alternative fingerings toggle works
- [ ] Fingering info displays correctly
- [ ] PWA installs correctly
- [ ] App works offline after first load

### Performance
- [ ] First contentful paint < 1.5s
- [ ] Smooth 60fps animations
- [ ] No layout shift on load

### To Update & Rebuild Later

When you make changes to the app:

## 1. Rebuild the PWA

npm run build

## 2. Rebuild APK with incremented version

KEYSTORE_PASSWORD=clarinet123 $(go env GOPATH)/bin/goapk build \
  -s ./dist \
  --manifest ./dist/manifest.webmanifest \
  --package com.clarinet.fingeringchart \
  --name "Clarinet Fingering" \
  --icon ./public/icon-512.png \
  --keystore clarinet-keystore.p12 \
  --version-code 3 \
  --version-name "1.0.2" \
  clarinet.apk
---
To Install on Students' Phones

1. Transfer clarinet.apk to their Android device
2. Enable "Install unknown apps" in Settings → Apps → Chrome/Samsung Internet
3. Open the APK file and tap Install
The app works completely offline after installation!

### Building an APK

Command to build an APK
 cd /Users/mpho/Documents/Mpho/Projects/React/clarinet_app && KEYSTORE_PASSWORD=clarinet123 $(go env GOPATH)/bin/goapk build -s ./dist --manifest ./dist/manifest.webmanifest --package com.clarinet.fingeringchart --name "Clarinet Fingering" --icon ./public/icon-512.png --keystore clarinet-keystore.p12 --version-code 6 --version-name "1.0.5" clarinet.apk