import React from 'react';
import { type Staff, type Part } from '@/features/score/scoreModel';
import { STAFF_HEIGHT, MEASURE_WIDTH } from './notationConstants';
import { MeasureRenderer } from './MeasureRenderer';

interface StaffRendererProps {
  staff: Staff;
  part: Part;
  y: number;          // top-of-staff Y offset
  selectedNoteId: string | null;
  onNoteClick: (
    partId: string,
    staffId: string,
    measureId: string,
    noteId: string
  ) => void;
  onMeasureClick: (
    partId: string,
    staffId: string,
    measureId: string,
    beatPosition: number,
    clickY: number
  ) => void;
}

export function StaffRenderer({
  staff,
  part,
  y,
  selectedNoteId,
  onNoteClick,
  onMeasureClick,
}: StaffRendererProps) {
  const bottomLineY = y + STAFF_HEIGHT;

  return (
    <g>
      {/* Part label */}
      <text
        x={8}
        y={y + STAFF_HEIGHT / 2 + 4}
        fontSize={11}
        fill="#555"
        fontFamily="sans-serif"
        style={{ userSelect: 'none' }}
      >
        {part.abbreviation}
      </text>

      {/* Measures */}
      {staff.measures.map((measure, idx) => {
        const measureX = 60 + idx * MEASURE_WIDTH;
        return (
          <MeasureRenderer
            key={measure.id}
            measure={measure}
            partId={part.id}
            staffId={staff.id}
            x={measureX}
            bottomLineY={bottomLineY}
            isFirst={idx === 0}
            selectedNoteId={selectedNoteId}
            onNoteClick={(noteId) =>
              onNoteClick(part.id, staff.id, measure.id, noteId)
            }
            onMeasureClick={(beatPos, clickY) =>
              onMeasureClick(part.id, staff.id, measure.id, beatPos, clickY)
            }
            clef={staff.clef}
          />
        );
      })}
    </g>
  );
}
