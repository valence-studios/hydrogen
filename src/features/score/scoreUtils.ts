import {
  Duration,
  type Measure,
  type Note,
  type Pitch,
  type Score,
  type Staff,
  type Part,
} from './scoreModel';

export function createId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function durationToBeats(d: Duration): number {
  switch (d) {
    case Duration.Whole:      return 4;
    case Duration.Half:       return 2;
    case Duration.Quarter:    return 1;
    case Duration.Eighth:     return 0.5;
    case Duration.Sixteenth:  return 0.25;
  }
}

export function measureCapacity(m: Measure): number {
  // Total beat capacity: numerator * (4 / denominator)
  return m.timeSignature.numerator * (4 / m.timeSignature.denominator);
}

export function measureUsedBeats(m: Measure): number {
  return m.notes.reduce((sum, n) => sum + durationToBeats(n.duration), 0);
}

function makeNote(
  type: 'note' | 'rest',
  pitch: Pitch | null,
  duration: Duration,
  beatPosition: number
): Note {
  return { id: createId(), type, pitch, duration, beatPosition };
}

export function createInitialScore(): Score {
  const measure1Id = createId();
  const measure2Id = createId();
  const measure3Id = createId();
  const measure4Id = createId();

  const timeSig = { numerator: 4, denominator: 4 };

  // Measure 1: C4 quarter, E4 quarter, G4 quarter, C5 quarter
  const measure1Notes: Note[] = [
    makeNote('note', { step: 'C', octave: 4, alter: 0 }, Duration.Quarter, 0),
    makeNote('note', { step: 'E', octave: 4, alter: 0 }, Duration.Quarter, 1),
    makeNote('note', { step: 'G', octave: 4, alter: 0 }, Duration.Quarter, 2),
    makeNote('note', { step: 'C', octave: 5, alter: 0 }, Duration.Quarter, 3),
  ];

  // Measure 2: G4 half, E4 quarter, D4 quarter
  const measure2Notes: Note[] = [
    makeNote('note', { step: 'G', octave: 4, alter: 0 }, Duration.Half, 0),
    makeNote('note', { step: 'E', octave: 4, alter: 0 }, Duration.Quarter, 2),
    makeNote('note', { step: 'D', octave: 4, alter: 0 }, Duration.Quarter, 3),
  ];

  const measures: Measure[] = [
    { id: measure1Id, number: 1, notes: measure1Notes, timeSignature: timeSig },
    { id: measure2Id, number: 2, notes: measure2Notes, timeSignature: timeSig },
    { id: measure3Id, number: 3, notes: [], timeSignature: timeSig },
    { id: measure4Id, number: 4, notes: [], timeSignature: timeSig },
  ];

  const staff: Staff = {
    id: createId(),
    clef: 'treble',
    measures,
  };

  const part: Part = {
    id: createId(),
    name: 'Piano',
    abbreviation: 'Pno.',
    staves: [staff],
  };

  const score: Score = {
    id: createId(),
    title: 'Untitled Score',
    composer: 'Composer',
    parts: [part],
  };

  return score;
}
