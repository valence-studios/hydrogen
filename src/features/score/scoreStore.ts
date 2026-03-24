import { create } from 'zustand';
import { type Note, type Score } from './scoreModel';
import { createId, createInitialScore, durationToBeats, measureUsedBeats } from './scoreUtils';

interface ScoreStore {
  score: Score;
  insertNote: (
    partId: string,
    staffId: string,
    measureId: string,
    note: Omit<Note, 'id'>
  ) => void;
  deleteNote: (
    partId: string,
    staffId: string,
    measureId: string,
    noteId: string
  ) => void;
  addMeasure: (partId: string, staffId: string) => void;
  updateTitle: (title: string) => void;
  clearMeasure: (partId: string, staffId: string, measureId: string) => void;
}

export const useScoreStore = create<ScoreStore>((set) => ({
  score: createInitialScore(),

  insertNote: (partId, staffId, measureId, noteData) => {
    set((state) => {
      const score = state.score;
      const newNote: Note = { ...noteData, id: createId() };

      const newParts = score.parts.map((part) => {
        if (part.id !== partId) return part;
        const newStaves = part.staves.map((staff) => {
          if (staff.id !== staffId) return staff;
          const newMeasures = staff.measures.map((measure) => {
            if (measure.id !== measureId) return measure;

            // Auto-compute beatPosition as end of last note if not specified
            const usedBeats = measureUsedBeats(measure);
            const beatPos =
              noteData.beatPosition >= 0
                ? noteData.beatPosition
                : usedBeats;

            const note: Note = { ...newNote, beatPosition: beatPos };
            return { ...measure, notes: [...measure.notes, note] };
          });
          return { ...staff, measures: newMeasures };
        });
        return { ...part, staves: newStaves };
      });

      return { score: { ...score, parts: newParts } };
    });
  },

  deleteNote: (partId, staffId, measureId, noteId) => {
    set((state) => {
      const score = state.score;
      const newParts = score.parts.map((part) => {
        if (part.id !== partId) return part;
        const newStaves = part.staves.map((staff) => {
          if (staff.id !== staffId) return staff;
          const newMeasures = staff.measures.map((measure) => {
            if (measure.id !== measureId) return measure;
            return {
              ...measure,
              notes: measure.notes.filter((n) => n.id !== noteId),
            };
          });
          return { ...staff, measures: newMeasures };
        });
        return { ...part, staves: newStaves };
      });
      return { score: { ...score, parts: newParts } };
    });
  },

  addMeasure: (partId, staffId) => {
    set((state) => {
      const score = state.score;
      const newParts = score.parts.map((part) => {
        if (part.id !== partId) return part;
        const newStaves = part.staves.map((staff) => {
          if (staff.id !== staffId) return staff;
          const lastMeasure = staff.measures[staff.measures.length - 1];
          const timeSig = lastMeasure
            ? lastMeasure.timeSignature
            : { numerator: 4, denominator: 4 };
          const newMeasure = {
            id: createId(),
            number: staff.measures.length + 1,
            notes: [],
            timeSignature: timeSig,
          };
          return { ...staff, measures: [...staff.measures, newMeasure] };
        });
        return { ...part, staves: newStaves };
      });
      return { score: { ...score, parts: newParts } };
    });
  },

  updateTitle: (title) => {
    set((state) => ({
      score: { ...state.score, title },
    }));
  },

  clearMeasure: (partId, staffId, measureId) => {
    set((state) => {
      const score = state.score;
      const newParts = score.parts.map((part) => {
        if (part.id !== partId) return part;
        const newStaves = part.staves.map((staff) => {
          if (staff.id !== staffId) return staff;
          const newMeasures = staff.measures.map((measure) => {
            if (measure.id !== measureId) return measure;
            return { ...measure, notes: [] };
          });
          return { ...staff, measures: newMeasures };
        });
        return { ...part, staves: newStaves };
      });
      return { score: { ...score, parts: newParts } };
    });
  },
}));

// Helper selector to count all notes in the score
export function countNotes(score: Score): number {
  return score.parts.reduce((total, part) => {
    return (
      total +
      part.staves.reduce((st, staff) => {
        return (
          st +
          staff.measures.reduce((sm, measure) => sm + measure.notes.length, 0)
        );
      }, 0)
    );
  }, 0);
}

// Helper to find a note by its IDs
export function findNote(
  score: Score,
  partId: string,
  staffId: string,
  measureId: string,
  noteId: string
): { note: Note; measureNumber: number; partName: string } | null {
  for (const part of score.parts) {
    if (part.id !== partId) continue;
    for (const staff of part.staves) {
      if (staff.id !== staffId) continue;
      for (const measure of staff.measures) {
        if (measure.id !== measureId) continue;
        const note = measure.notes.find((n) => n.id === noteId);
        if (note) {
          return { note, measureNumber: measure.number, partName: part.name };
        }
      }
    }
  }
  return null;
}

// Used in insertNote to determine next beat position
export { measureUsedBeats, durationToBeats };
