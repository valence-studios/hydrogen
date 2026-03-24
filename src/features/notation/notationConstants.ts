export const SPACE = 8; // pixels per staff space
export const STAFF_LINE_COUNT = 5;
export const STAFF_HEIGHT = SPACE * 4; // 32px (4 spaces between 5 lines)
export const MEASURE_WIDTH = 200;
export const STAFF_PADDING_TOP = 40; // above top staff line
export const STAFF_PADDING_BOTTOM = 40; // below bottom staff line
export const CLEF_WIDTH = 30;
export const TIME_SIG_WIDTH = 20;
export const NOTE_HEAD_RX = SPACE * 0.55;
export const NOTE_HEAD_RY = SPACE * 0.4;
export const STEM_HEIGHT = SPACE * 3.5;
export const LEDGER_LINE_HALF_WIDTH = SPACE * 0.9;

// Treble clef note positions from bottom line (E4)
// Each step = SPACE/2 pixels upward
export const NOTE_NAME_INDEX: Record<string, number> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};
