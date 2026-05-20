# Clarinet Learning Guide

An interactive Progressive Web App (PWA) for Bb clarinet players — from beginners to advanced. Features an interactive fingering chart with SVG diagram, scales library, ear training, music theory lessons, metronome with scale practice, transposition tool, and practice tracker.

## Features

| Feature | Description |
|---------|-------------|
| **Fingering Chart** | Interactive SVG clarinet diagram with 45 notes (E3–C7), 3 registers, alternative fingerings |
| **Scales** | 11 scale types (Major, Minor, Chromatic, Blues, etc.) with per-register root notes and solfege |
| **Learn** | 26 tutorial sections across beginner/intermediate/advanced, embedded YouTube videos, recommended books |
| **Music Theory** | 4 modules covering staff reading, pitches, rhythms, and connecting notation to fingerings |
| **Quiz** | Fingering identification quiz + ear training (note & interval recognition) |
| **Ear Training** | Listen and identify notes/intervals with synthesizer playback |
| **Metronome** | Full-featured metronome: tap tempo, 7 time signatures, 4 subdivisions, volume control, presets |
| **Scale Practice** | Metronome-integrated scale practice: play/rest beats, direction (up/down/both), loop modes, staff visualization |
| **Transposition** | Bb clarinet written-to-concert pitch converter with frequency display |
| **Practice Timer** | Session tracking with daily/weekly totals and streak counter |

## Tech Stack

- **Vite** + **React 18** + **TypeScript**
- **TailwindCSS** with dark mode
- **Vitest** + **@testing-library/react**
- **vite-plugin-pwa** (offline-first PWA)
- **Web Audio API** (metronome clicks and note playback)

## Getting Started

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm test         # Run tests
npm run lint     # Run ESLint
```

## PWA

After building, the app is fully installable on mobile devices and works offline:

1. Build: `npm run build`
2. The `dist/` directory contains the PWA with service worker
3. For Android APK packaging, see `SPEC.md`

## Project Structure

```
src/
├── components/        # React components
│   ├── icons/         # SVG icon components
│   ├── ClarinetDiagram.tsx
│   ├── FingeringInfo.tsx
│   ├── NoteSelector.tsx
│   ├── NavigationTabs.tsx
│   ├── MetronomeView.tsx
│   ├── QuizView.tsx
│   ├── TutorialView.tsx
│   ├── TheoryPanel.tsx
│   └── ...
├── data/              # Static data and utilities
│   ├── fingerings.ts  # 45 notes with key mappings
│   ├── scales.ts      # 11 scale types
│   ├── audio.ts       # Web Audio helpers
│   ├── metronome.ts   # Click generation
│   └── ...
├── hooks/             # Custom React hooks
│   ├── useDarkMode.ts
│   ├── useQuizState.ts
│   ├── useMetronome.ts
│   ├── useScalePractice.ts
│   └── ...
├── types/             # TypeScript type definitions
├── __tests__/         # Test files
├── App.tsx            # Root component
└── main.tsx           # Entry point
```

## Registers

| Register | Range | Notes | Description |
|----------|-------|-------|-------------|
| Chalumeau | E3 – Bb4 | 19 | Low register, no register key |
| Clarion | B4 – C6 | 14 | Middle register, uses register key |
| Altissimo | C#6 – C7 | 12 | High register, forked fingerings |

## Key Map

The SVG diagram supports 25 interactive keys: thumb keys, left/right hand fingers, pinky keys, side keys, trill keys, and the A/A-flat mechanism keys.

## Testing

```bash
npm test
```

Tests cover:
- Fingering data integrity (all 45 notes, key IDs, register boundaries, alternative fingerings)
- Scale calculations (12 scales across multiple roots)
- Metronome audio function exports
- App smoke test (renders, navigation, diagram)

## Build for Production

```bash
npm run build
npm run preview
```

The PWA service worker precaches all assets for offline use.
