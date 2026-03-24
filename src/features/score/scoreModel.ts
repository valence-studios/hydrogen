export type NoteName = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
export type Accidental = -1 | 0 | 1;

export interface Pitch {
  step: NoteName;
  octave: number;
  alter: Accidental;
}

export enum Duration {
  Whole = 'whole',
  Half = 'half',
  Quarter = 'quarter',
  Eighth = 'eighth',
  Sixteenth = 'sixteenth',
}

export interface Note {
  id: string;
  type: 'note' | 'rest';
  pitch: Pitch | null;
  duration: Duration;
  beatPosition: number; // quarter-note beats from measure start
}

export interface TimeSignature {
  numerator: number;
  denominator: number;
}

export interface Measure {
  id: string;
  number: number;
  notes: Note[];
  timeSignature: TimeSignature;
}

export type ClefType = 'treble' | 'bass';

export interface Staff {
  id: string;
  clef: ClefType;
  measures: Measure[];
}

export interface Part {
  id: string;
  name: string;
  abbreviation: string;
  staves: Staff[];
}

export interface Score {
  id: string;
  title: string;
  composer: string;
  parts: Part[];
}
