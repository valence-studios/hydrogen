import React from 'react';
import { type Measure, type ClefType } from '@/features/score/scoreModel';
import {
  SPACE,
  STAFF_LINE_COUNT,
  STAFF_HEIGHT,
  MEASURE_WIDTH,
  CLEF_WIDTH,
  TIME_SIG_WIDTH,
} from './notationConstants';
import { NoteRenderer } from './NoteRenderer';
import { measureCapacity } from '@/features/score/scoreUtils';

interface MeasureRendererProps {
  measure: Measure;
  partId: string;
  staffId: string;
  x: number;            // left edge of measure
  bottomLineY: number;
  isFirst: boolean;     // whether to show clef + time signature
  selectedNoteId: string | null;
  onNoteClick: (noteId: string) => void;
  onMeasureClick: (beatPosition: number, pitchY: number) => void;
  clef: ClefType;
}

export function MeasureRenderer({
  measure,
  x,
  bottomLineY,
  isFirst,
  selectedNoteId,
  onNoteClick,
  onMeasureClick,
  clef,
}: MeasureRendererProps) {
  const staffTop = bottomLineY - STAFF_HEIGHT;

  // Content start X (after clef + time sig if first)
  const contentOffsetX = isFirst ? CLEF_WIDTH + TIME_SIG_WIDTH + 4 : 4;
  const contentStartX = x + contentOffsetX;
  const availableWidth = MEASURE_WIDTH - contentOffsetX - 8;

  const totalBeats = measureCapacity(measure);

  // Handle click on measure background → compute beat + pitch
  const handleMeasureClick = (e: React.MouseEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgEl = e.currentTarget.closest('svg');
    if (!svgEl) return;
    const svgRect = svgEl.getBoundingClientRect();
    const clickX = e.clientX - svgRect.left;
    const clickY = e.clientY - svgRect.top;

    // Compute beat position from X
    const relX = clickX - contentStartX;
    const beatFraction = relX / availableWidth;
    const beatRaw = Math.max(0, Math.min(totalBeats - 0.001, beatFraction * totalBeats));
    const beatPosition = Math.floor(beatRaw);

    onMeasureClick(beatPosition, clickY);
  };

  return (
    <g>
      {/* Staff lines */}
      {Array.from({ length: STAFF_LINE_COUNT }, (_, i) => {
        const lineY = staffTop + i * SPACE;
        return (
          <line
            key={i}
            x1={x}
            y1={lineY}
            x2={x + MEASURE_WIDTH}
            y2={lineY}
            stroke="#1a1a1a"
            strokeWidth={1}
          />
        );
      })}

      {/* Left barline */}
      <line
        x1={x}
        y1={staffTop}
        x2={x}
        y2={bottomLineY}
        stroke="#1a1a1a"
        strokeWidth={isFirst ? 2 : 1}
      />

      {/* Right barline */}
      <line
        x1={x + MEASURE_WIDTH}
        y1={staffTop}
        x2={x + MEASURE_WIDTH}
        y2={bottomLineY}
        stroke="#1a1a1a"
        strokeWidth={1}
      />

      {/* Clef symbol (first measure only) */}
      {isFirst && clef === 'treble' && (
        <text
          x={x + 4}
          y={bottomLineY - SPACE * 0.5}
          fontSize={36}
          fontFamily="serif"
          fill="#1a1a1a"
          style={{ userSelect: 'none' }}
        >
          𝄞
        </text>
      )}
      {isFirst && clef === 'bass' && (
        <text
          x={x + 4}
          y={bottomLineY - SPACE}
          fontSize={28}
          fontFamily="serif"
          fill="#1a1a1a"
          style={{ userSelect: 'none' }}
        >
          𝄢
        </text>
      )}

      {/* Time signature (first measure only) */}
      {isFirst && (
        <>
          <text
            x={x + CLEF_WIDTH + 4}
            y={staffTop + SPACE * 1.2}
            fontSize={SPACE * 1.8}
            fontFamily="sans-serif"
            fontWeight="bold"
            fill="#1a1a1a"
            textAnchor="middle"
            style={{ userSelect: 'none' }}
          >
            {measure.timeSignature.numerator}
          </text>
          <text
            x={x + CLEF_WIDTH + 4}
            y={staffTop + SPACE * 3.2}
            fontSize={SPACE * 1.8}
            fontFamily="sans-serif"
            fontWeight="bold"
            fill="#1a1a1a"
            textAnchor="middle"
            style={{ userSelect: 'none' }}
          >
            {measure.timeSignature.denominator}
          </text>
        </>
      )}

      {/* Clickable measure background */}
      <rect
        x={contentStartX}
        y={staffTop - SPACE * 2}
        width={availableWidth}
        height={STAFF_HEIGHT + SPACE * 4}
        fill="transparent"
        style={{ cursor: 'crosshair' }}
        onClick={handleMeasureClick}
      />

      {/* Notes */}
      {measure.notes.map((note) => {
        const beatFraction = totalBeats > 0 ? note.beatPosition / totalBeats : 0;
        const noteX = contentStartX + beatFraction * availableWidth + (availableWidth / (totalBeats * 2));

        return (
          <NoteRenderer
            key={note.id}
            note={note}
            x={noteX}
            bottomLineY={bottomLineY}
            isSelected={note.id === selectedNoteId}
            onClick={() => onNoteClick(note.id)}
          />
        );
      })}

      {/* Measure number label */}
      <text
        x={x + 2}
        y={staffTop - 4}
        fontSize={9}
        fill="#666"
        fontFamily="sans-serif"
        style={{ userSelect: 'none' }}
      >
        {measure.number}
      </text>
    </g>
  );
}
