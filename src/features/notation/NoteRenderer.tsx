import React from 'react';
import { type Note, Duration } from '@/features/score/scoreModel';
import {
  SPACE,
  NOTE_HEAD_RX,
  NOTE_HEAD_RY,
  STEM_HEIGHT,
  LEDGER_LINE_HALF_WIDTH,
  NOTE_NAME_INDEX,
  STAFF_HEIGHT,
} from './notationConstants';

interface NoteRendererProps {
  note: Note;
  x: number;          // center X of note head
  bottomLineY: number; // Y of bottom staff line
  isSelected: boolean;
  onClick: () => void;
}

/**
 * Compute diatonic steps from E4 (treble clef bottom line = step 0).
 * Positive = upward (higher pitch), negative = downward.
 */
function stepFromE4(step: string, octave: number): number {
  // E4 is at position: octave 4 * 7 notes + index of E (2)
  const e4Abs = 4 * 7 + NOTE_NAME_INDEX['E'];
  const noteAbs = octave * 7 + NOTE_NAME_INDEX[step];
  return noteAbs - e4Abs;
}

/**
 * Compute ledger line positions needed outside the staff.
 * Staff spans steps 0 (E4, bottom line) to 8 (F5, top line).
 * Even steps are on lines, odd steps are in spaces.
 */
function getLedgerLines(step: number): number[] {
  const lines: number[] = [];

  if (step < 0) {
    // Below the staff: need ledger lines at steps -2, -4, -6, ...
    for (let s = -2; s >= step; s -= 2) {
      lines.push(s);
    }
    // Middle C (C4) is at step -2
  } else if (step > 8) {
    // Above the staff: need ledger lines at steps 10, 12, 14, ...
    for (let s = 10; s <= step; s += 2) {
      lines.push(s);
    }
  }

  // Special case: middle C (step -2) also needs a ledger line
  // Already handled by step < 0 loop

  return lines;
}

export function NoteRenderer({ note, x, bottomLineY, isSelected, onClick }: NoteRendererProps) {
  if (note.type === 'rest') {
    return <RestRenderer note={note} x={x} bottomLineY={bottomLineY} isSelected={isSelected} onClick={onClick} />;
  }

  if (!note.pitch) return null;

  const { step, octave, alter } = note.pitch;
  const dStep = stepFromE4(step, octave);
  const y = bottomLineY - dStep * (SPACE / 2);

  const isFilled =
    note.duration === Duration.Quarter ||
    note.duration === Duration.Eighth ||
    note.duration === Duration.Sixteenth;

  const isWhole = note.duration === Duration.Whole;

  // Stem direction: up if note is below middle line (B4 = step 4), down if above
  const stemUp = dStep < 4;

  // Ledger lines
  const ledgerLines = getLedgerLines(dStep);

  // Flag for eighth/sixteenth
  const hasFlag =
    note.duration === Duration.Eighth || note.duration === Duration.Sixteenth;
  const hasDoubleFlag = note.duration === Duration.Sixteenth;

  // Stem geometry
  const stemX = stemUp ? x + NOTE_HEAD_RX * 0.8 : x - NOTE_HEAD_RX * 0.8;
  const stemStartY = stemUp ? y - NOTE_HEAD_RY * 0.5 : y + NOTE_HEAD_RY * 0.5;
  const stemEndY = stemUp ? stemStartY - STEM_HEIGHT : stemStartY + STEM_HEIGHT;

  const accentalOffsetX = alter !== 0 ? -NOTE_HEAD_RX * 2 : 0;

  return (
    <g>
      {/* Selection highlight */}
      {isSelected && (
        <ellipse
          cx={x}
          cy={y}
          rx={NOTE_HEAD_RX + 4}
          ry={NOTE_HEAD_RY + 4}
          fill="hsl(217.2 91.2% 59.8% / 0.35)"
          stroke="hsl(217.2 91.2% 59.8%)"
          strokeWidth={1.5}
        />
      )}

      {/* Ledger lines */}
      {ledgerLines.map((ls) => {
        const ly = bottomLineY - ls * (SPACE / 2);
        return (
          <line
            key={ls}
            x1={x - LEDGER_LINE_HALF_WIDTH}
            y1={ly}
            x2={x + LEDGER_LINE_HALF_WIDTH}
            y2={ly}
            stroke="#1a1a1a"
            strokeWidth={1.5}
          />
        );
      })}

      {/* Accidental */}
      {alter === 1 && (
        <text
          x={x + accentalOffsetX - 2}
          y={y + 4}
          fontSize={12}
          fontFamily="serif"
          fill="#1a1a1a"
          textAnchor="middle"
        >
          ♯
        </text>
      )}
      {alter === -1 && (
        <text
          x={x + accentalOffsetX - 2}
          y={y + 4}
          fontSize={14}
          fontFamily="serif"
          fill="#1a1a1a"
          textAnchor="middle"
        >
          ♭
        </text>
      )}

      {/* Note head */}
      <ellipse
        cx={x}
        cy={y}
        rx={NOTE_HEAD_RX}
        ry={NOTE_HEAD_RY}
        fill={isFilled ? '#1a1a1a' : 'white'}
        stroke="#1a1a1a"
        strokeWidth={1.5}
        transform={isWhole ? undefined : `rotate(-15, ${x}, ${y})`}
      />

      {/* Stem */}
      {!isWhole && (
        <line
          x1={stemX}
          y1={stemStartY}
          x2={stemX}
          y2={stemEndY}
          stroke="#1a1a1a"
          strokeWidth={1.5}
        />
      )}

      {/* Flag(s) for eighth / sixteenth */}
      {hasFlag && (
        <path
          d={stemUp
            ? `M ${stemX} ${stemEndY} C ${stemX + 14} ${stemEndY + 6}, ${stemX + 16} ${stemEndY + 14}, ${stemX + 8} ${stemEndY + 20}`
            : `M ${stemX} ${stemEndY} C ${stemX + 14} ${stemEndY - 6}, ${stemX + 16} ${stemEndY - 14}, ${stemX + 8} ${stemEndY - 20}`
          }
          fill="none"
          stroke="#1a1a1a"
          strokeWidth={1.5}
        />
      )}
      {hasDoubleFlag && (
        <path
          d={stemUp
            ? `M ${stemX} ${stemEndY + 8} C ${stemX + 14} ${stemEndY + 14}, ${stemX + 16} ${stemEndY + 22}, ${stemX + 8} ${stemEndY + 28}`
            : `M ${stemX} ${stemEndY - 8} C ${stemX + 14} ${stemEndY - 14}, ${stemX + 16} ${stemEndY - 22}, ${stemX + 8} ${stemEndY - 28}`
          }
          fill="none"
          stroke="#1a1a1a"
          strokeWidth={1.5}
        />
      )}

      {/* Click target (transparent, slightly larger) */}
      <ellipse
        cx={x}
        cy={y}
        rx={NOTE_HEAD_RX + 5}
        ry={NOTE_HEAD_RY + 5}
        fill="transparent"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      />
    </g>
  );
}

/** Simple rest renderer */
function RestRenderer({
  note,
  x,
  bottomLineY,
  isSelected,
  onClick,
}: NoteRendererProps) {
  // Middle of the staff
  const midY = bottomLineY - STAFF_HEIGHT / 2;

  let restEl: React.ReactNode;

  switch (note.duration) {
    case Duration.Whole:
      // Whole rest: filled rectangle hanging below a line
      restEl = (
        <rect
          x={x - SPACE * 0.8}
          y={midY - SPACE * 0.5}
          width={SPACE * 1.6}
          height={SPACE * 0.5}
          fill="#1a1a1a"
        />
      );
      break;
    case Duration.Half:
      // Half rest: filled rectangle sitting on a line
      restEl = (
        <rect
          x={x - SPACE * 0.8}
          y={midY}
          width={SPACE * 1.6}
          height={SPACE * 0.5}
          fill="#1a1a1a"
        />
      );
      break;
    case Duration.Quarter:
      restEl = (
        <text
          x={x}
          y={midY + 6}
          fontSize={20}
          fontFamily="serif"
          fill="#1a1a1a"
          textAnchor="middle"
        >
          𝄽
        </text>
      );
      break;
    case Duration.Eighth:
      restEl = (
        <text
          x={x}
          y={midY + 6}
          fontSize={16}
          fontFamily="serif"
          fill="#1a1a1a"
          textAnchor="middle"
        >
          𝄾
        </text>
      );
      break;
    case Duration.Sixteenth:
      restEl = (
        <text
          x={x}
          y={midY + 6}
          fontSize={14}
          fontFamily="serif"
          fill="#1a1a1a"
          textAnchor="middle"
        >
          𝄿
        </text>
      );
      break;
  }

  return (
    <g>
      {isSelected && (
        <rect
          x={x - SPACE}
          y={midY - SPACE}
          width={SPACE * 2}
          height={SPACE * 2}
          rx={2}
          fill="hsl(217.2 91.2% 59.8% / 0.3)"
          stroke="hsl(217.2 91.2% 59.8%)"
          strokeWidth={1}
        />
      )}
      {restEl}
      <rect
        x={x - SPACE}
        y={midY - SPACE}
        width={SPACE * 2}
        height={SPACE * 2}
        fill="transparent"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      />
    </g>
  );
}
