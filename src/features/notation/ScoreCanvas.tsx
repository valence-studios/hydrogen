import React, { useEffect, useRef, useCallback } from 'react';
import { useScoreStore } from '@/features/score/scoreStore';
import { useEditorStore } from '@/features/editor/editorStore';
import { type NoteName, type Pitch, Duration } from '@/features/score/scoreModel';
import { StaffRenderer } from './StaffRenderer';
import {
  SPACE,
  STAFF_HEIGHT,
  STAFF_PADDING_TOP,
  STAFF_PADDING_BOTTOM,
  MEASURE_WIDTH,
} from './notationConstants';
import { measureCapacity, measureUsedBeats, durationToBeats } from '@/features/score/scoreUtils';

const PART_GAP = 60; // vertical gap between parts
const LEFT_MARGIN = 60;

const NOTE_ORDER: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

/**
 * Convert Y coordinate to a Pitch using treble clef diatonic step mapping.
 * E4 is at step 0 (bottom line of treble clef staff).
 */
function yToPitch(clickY: number, bottomLineY: number): Pitch {
  const stepFromE4 = Math.round((bottomLineY - clickY) / (SPACE / 2));
  // E4 = octave 4, index 2 (E is index 2 in C,D,E,F,G,A,B)
  const e4Abs = 4 * 7 + 2;
  const absoluteStep = stepFromE4 + e4Abs;
  const octave = Math.floor(absoluteStep / 7);
  const noteIndex = ((absoluteStep % 7) + 7) % 7;
  return {
    step: NOTE_ORDER[noteIndex],
    octave,
    alter: 0,
  };
}

export function ScoreCanvas() {
  const score = useScoreStore((s) => s.score);
  const insertNote = useScoreStore((s) => s.insertNote);
  const deleteNote = useScoreStore((s) => s.deleteNote);

  const activeTool = useEditorStore((s) => s.activeTool);
  const activeDuration = useEditorStore((s) => s.activeDuration);
  const zoom = useEditorStore((s) => s.zoom);
  const selection = useEditorStore((s) => s.selection);
  const setSelection = useEditorStore((s) => s.setSelection);
  const setActiveTool = useEditorStore((s) => s.setActiveTool);
  const setActiveDuration = useEditorStore((s) => s.setActiveDuration);

  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.key) {
        case '1':
          setActiveDuration(Duration.Whole);
          break;
        case '2':
          setActiveDuration(Duration.Half);
          break;
        case '4':
          setActiveDuration(Duration.Quarter);
          break;
        case '8':
          setActiveDuration(Duration.Eighth);
          break;
        case '6':
          setActiveDuration(Duration.Sixteenth);
          break;
        case 'n':
          setActiveTool('note');
          break;
        case 'Escape':
          setActiveTool('select');
          setSelection(null);
          break;
        case 'Delete':
        case 'Backspace':
          if (selection) {
            deleteNote(
              selection.partId,
              selection.staffId,
              selection.measureId,
              selection.noteId
            );
            setSelection(null);
          }
          break;
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selection, setActiveDuration, setActiveTool, setSelection, deleteNote]);

  // Compute SVG dimensions
  const maxMeasureCount = Math.max(
    ...score.parts.flatMap((p) => p.staves.map((s) => s.measures.length)),
    1
  );
  const svgWidth = LEFT_MARGIN + maxMeasureCount * MEASURE_WIDTH + 40;

  const totalStaves = score.parts.reduce(
    (sum, p) => sum + p.staves.length,
    0
  );
  const svgHeight =
    STAFF_PADDING_TOP +
    totalStaves * (STAFF_HEIGHT + STAFF_PADDING_TOP + STAFF_PADDING_BOTTOM) +
    (score.parts.length - 1) * PART_GAP +
    40;

  // Build stave Y positions
  const staveYPositions: {
    partIdx: number;
    staffIdx: number;
    y: number;
  }[] = [];

  let currentY = STAFF_PADDING_TOP;
  score.parts.forEach((part, partIdx) => {
    part.staves.forEach((_, staffIdx) => {
      staveYPositions.push({ partIdx, staffIdx, y: currentY });
      currentY += STAFF_HEIGHT + STAFF_PADDING_TOP + STAFF_PADDING_BOTTOM;
    });
    if (partIdx < score.parts.length - 1) {
      currentY += PART_GAP;
    }
  });

  const handleNoteClick = useCallback(
    (
      partId: string,
      staffId: string,
      measureId: string,
      noteId: string
    ) => {
      if (activeTool === 'select') {
        setSelection({ partId, staffId, measureId, noteId });
      }
    },
    [activeTool, setSelection]
  );

  const handleMeasureClick = useCallback(
    (
      partId: string,
      staffId: string,
      measureId: string,
      beatPosition: number,
      clickY: number
    ) => {
      if (activeTool !== 'note' && activeTool !== 'rest') return;

      // Find the measure to check capacity
      const part = score.parts.find((p) => p.id === partId);
      if (!part) return;
      const staff = part.staves.find((s) => s.id === staffId);
      if (!staff) return;
      const measure = staff.measures.find((m) => m.id === measureId);
      if (!measure) return;

      const capacity = measureCapacity(measure);
      const used = measureUsedBeats(measure);
      const needed = durationToBeats(activeDuration);

      if (used + needed > capacity + 0.001) {
        // No room — don't insert
        return;
      }

      if (activeTool === 'rest') {
        insertNote(partId, staffId, measureId, {
          type: 'rest',
          pitch: null,
          duration: activeDuration,
          beatPosition,
        });
        return;
      }

      // Compute pitch from Y position
      // We need the bottomLineY for this staff
      const staveEntry = staveYPositions.find(
        (sv) =>
          score.parts[sv.partIdx]?.id === partId &&
          score.parts[sv.partIdx]?.staves[sv.staffIdx]?.id === staffId
      );
      if (!staveEntry) return;

      const bottomLineY = staveEntry.y + STAFF_HEIGHT;
      const pitch = yToPitch(clickY, bottomLineY);

      insertNote(partId, staffId, measureId, {
        type: 'note',
        pitch,
        duration: activeDuration,
        beatPosition,
      });
    },
    [activeTool, activeDuration, score, insertNote, staveYPositions]
  );

  const scaleFactor = zoom / 100;

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-auto bg-zinc-800"
      style={{ cursor: activeTool === 'note' ? 'crosshair' : 'default' }}
    >
      {/* Score area with paper-like background */}
      <div
        className="m-6 rounded shadow-2xl"
        style={{
          background: '#f5f2eb',
          minWidth: svgWidth * scaleFactor + 48,
          display: 'inline-block',
          padding: '24px',
        }}
      >
        <div
          style={{
            transformOrigin: 'top left',
            transform: `scale(${scaleFactor})`,
            width: svgWidth,
          }}
        >
          {/* Score title */}
          <div
            style={{
              textAlign: 'center',
              marginBottom: 8,
              fontFamily: 'serif',
              color: '#1a1a1a',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 'bold' }}>
              {score.title}
            </div>
            <div style={{ fontSize: 13, marginTop: 2 }}>{score.composer}</div>
          </div>

          <svg
            width={svgWidth}
            height={svgHeight}
            style={{ display: 'block' }}
          >
            {/* Render each staff */}
            {score.parts.map((part, partIdx) =>
              part.staves.map((staff, staffIdx) => {
                const entry = staveYPositions.find(
                  (sv) => sv.partIdx === partIdx && sv.staffIdx === staffIdx
                );
                if (!entry) return null;

                // Find if anything in this staff is selected
                const selectedNoteId =
                  selection?.partId === part.id &&
                  selection?.staffId === staff.id
                    ? selection.noteId
                    : null;

                return (
                  <StaffRenderer
                    key={staff.id}
                    staff={staff}
                    part={part}
                    y={entry.y}
                    selectedNoteId={selectedNoteId}
                    onNoteClick={handleNoteClick}
                    onMeasureClick={handleMeasureClick}
                  />
                );
              })
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
