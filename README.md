# Hydrogen — Music Notation Desktop App

A professional music notation desktop application built with Tauri, React, TypeScript, and Vite. Developed by Valence Studios.

## Prerequisites

- **Node.js** 18+ (with npm)
- **Rust** + Cargo (latest stable, via [rustup](https://rustup.rs/))
- **Tauri Prerequisites**: see [Tauri v2 prerequisites](https://tauri.app/start/prerequisites/) for your OS
  - **Windows**: Microsoft Visual Studio C++ Build Tools + WebView2
  - **macOS**: Xcode Command Line Tools
  - **Linux**: Various system packages (libwebkit2gtk, etc.)

## Setup & Running

```bash
# Install JavaScript dependencies
npm install

# Run in development mode (starts Vite dev server + Tauri window)
npm run tauri dev

# Build for production
npm run tauri build
```

## Architecture Overview

```
src/
├── app/              # App shell layout
├── components/
│   ├── ui/           # shadcn/ui primitives (Button, Dialog, etc.)
│   ├── TopBar.tsx    # Main toolbar with menus, playback, tools
│   ├── Sidebar.tsx   # Score structure panel
│   ├── InspectorPanel.tsx  # Contextual properties panel
│   └── StatusBar.tsx # Bottom status bar
├── features/
│   ├── editor/       # Editor state (tool, duration, zoom, selection)
│   ├── score/        # Score data model, store, and utilities
│   └── notation/     # SVG-based music notation rendering
└── lib/
    └── utils.ts      # Tailwind class utility

src-tauri/            # Rust/Tauri backend
```

### State Management

- **scoreStore** (Zustand): holds the entire `Score` document — parts, staves, measures, notes
- **editorStore** (Zustand): UI state — active tool, selected duration, zoom level, current selection

### Notation Rendering

Music notation is rendered as SVG directly in React. The rendering pipeline is:

```
ScoreCanvas → StaffRenderer → MeasureRenderer → NoteRenderer
```

Notes are positioned using diatonic step calculations relative to the treble clef bottom line (E4).

## What Is Implemented

- Full score data model (Score, Part, Staff, Measure, Note, Pitch)
- Zustand stores with immutable updates
- SVG-based notation rendering (treble clef, barlines, noteheads, stems, ledger lines)
- Note insertion by clicking on the score canvas (note-entry mode)
- Note selection (select mode) with inspector panel updates
- Keyboard shortcuts (1/2/4/8 for durations, n for note tool, Escape for select, Delete to delete note)
- Top toolbar with menus, playback controls, duration/tool selectors, zoom
- Sidebar showing score structure (parts, staves, measures)
- Inspector panel showing selected note properties
- Status bar
- Dark mode (zinc-based) with shadcn/ui design system
- Seeded demo score with notes in the first two measures

## Future Work

- MIDI playback via Web Audio API
- MusicXML import/export
- Multiple parts/instruments
- Key signatures and key signature transposition
- Dynamics, articulations, and expressions
- Ties and slurs
- Multiple voices per staff
- Undo/redo history
- Page layout mode
- PDF export
- Plugin system
