import { create } from 'zustand';
import { Duration } from '@/features/score/scoreModel';

export type EditorTool = 'select' | 'note' | 'rest';

export interface NoteSelection {
  partId: string;
  staffId: string;
  measureId: string;
  noteId: string;
}

interface EditorStore {
  activeTool: EditorTool;
  activeDuration: Duration;
  zoom: number;
  isPlaying: boolean;
  selection: NoteSelection | null;

  setActiveTool: (tool: EditorTool) => void;
  setActiveDuration: (duration: Duration) => void;
  setZoom: (zoom: number) => void;
  togglePlayback: () => void;
  setSelection: (sel: NoteSelection | null) => void;
}

export const useEditorStore = create<EditorStore>((set) => ({
  activeTool: 'select',
  activeDuration: Duration.Quarter,
  zoom: 100,
  isPlaying: false,
  selection: null,

  setActiveTool: (tool) => set({ activeTool: tool }),
  setActiveDuration: (duration) => set({ activeDuration: duration }),
  setZoom: (zoom) => set({ zoom: Math.max(50, Math.min(200, zoom)) }),
  togglePlayback: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setSelection: (sel) => set({ selection: sel }),
}));
